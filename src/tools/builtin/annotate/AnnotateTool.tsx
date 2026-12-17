"use client";

import { useEffect, useRef, useState } from "react";
import {
  ErrorBanner,
  Field,
  FileInput,
  KitInput,
  primaryBtnClass,
  secondaryBtnClass,
} from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { canvasPngDataUrl } from "../qr/calc";

type Mode = "pen" | "highlight" | "blur" | "arrow" | "text";

const HISTORY_MAX = 30;

export function AnnotateTool() {
  const { locale } = useLanguage();
  const da = locale === "da";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const snapshot = useRef<ImageData | null>(null);
  const history = useRef<ImageData[]>([]);
  const [mode, setMode] = useState<Mode>("pen");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [textValue, setTextValue] = useState("");
  const [canUndo, setCanUndo] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  function pushHistory(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
    try {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
      history.current.push(data);
      if (history.current.length > HISTORY_MAX) history.current.shift();
      setCanUndo(history.current.length > 0);
    } catch {
      /* ignore */
    }
  }

  function undo() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || history.current.length === 0) return;
    const prev = history.current.pop()!;
    ctx.putImageData(prev, 0, 0);
    setCanUndo(history.current.length > 0);
  }

  async function onFile(file: File | null) {
    if (!file) return;
    setError(null);
    history.current = [];
    setCanUndo(false);
    try {
      const url = URL.createObjectURL(file);
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("image"));
        img.src = url;
      });
      URL.revokeObjectURL(url);
      const canvas = canvasRef.current;
      if (!canvas) return;
      const maxW = 900;
      const scale = Math.min(1, maxW / img.naturalWidth);
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      setReady(true);
    } catch {
      setError(
        da ? "Billedet kunne ikke indlæses." : "Could not load the image.",
      );
      setReady(false);
    }
  }

  function pos(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const sx = canvas.width / rect.width;
    const sy = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * sx,
      y: (e.clientY - rect.top) * sy,
    };
  }

  function applyBlurRect(
    ctx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
  ) {
    const canvas = ctx.canvas;
    const rawX = Math.min(x0, x1);
    const rawY = Math.min(y0, y1);
    const rawW = Math.max(1, Math.abs(x1 - x0));
    const rawH = Math.max(1, Math.abs(y1 - y0));
    const x = Math.max(0, Math.min(canvas.width - 1, Math.floor(rawX)));
    const y = Math.max(0, Math.min(canvas.height - 1, Math.floor(rawY)));
    const w = Math.max(
      1,
      Math.min(canvas.width - x, Math.ceil(rawW - (x - rawX))),
    );
    const h = Math.max(
      1,
      Math.min(canvas.height - y, Math.ceil(rawH - (y - rawY))),
    );
    if (w <= 0 || h <= 0) return;
    const sample = ctx.getImageData(x, y, w, h);
    const tmp = document.createElement("canvas");
    tmp.width = Math.max(1, Math.floor(w / 8));
    tmp.height = Math.max(1, Math.floor(h / 8));
    const tctx = tmp.getContext("2d");
    if (!tctx) return;
    const put = document.createElement("canvas");
    put.width = w;
    put.height = h;
    put.getContext("2d")?.putImageData(sample, 0, 0);
    tctx.imageSmoothingEnabled = true;
    tctx.drawImage(put, 0, 0, tmp.width, tmp.height);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(tmp, 0, 0, tmp.width, tmp.height, x, y, w, h);
  }

  function drawArrow(
    ctx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
  ) {
    const head = 14;
    const angle = Math.atan2(y1 - y0, x1 - x0);
    ctx.strokeStyle = "#e11d48";
    ctx.fillStyle = "#e11d48";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(
      x1 - head * Math.cos(angle - Math.PI / 7),
      y1 - head * Math.sin(angle - Math.PI / 7),
    );
    ctx.lineTo(
      x1 - head * Math.cos(angle + Math.PI / 7),
      y1 - head * Math.sin(angle + Math.PI / 7),
    );
    ctx.closePath();
    ctx.fill();
  }

  const modes: { id: Mode; label: string }[] = [
    { id: "pen", label: da ? "Pen" : "Pen" },
    { id: "highlight", label: da ? "Markér" : "Highlight" },
    { id: "blur", label: da ? "Slør" : "Blur" },
    { id: "arrow", label: da ? "Pil" : "Arrow" },
    { id: "text", label: da ? "Tekst" : "Text" },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <p className="text-sm text-muted">
        {da
          ? "Upload et screenshot. Tegn, markér, slør, sæt pile eller tekst. Fortryd med ét tryk."
          : "Upload a screenshot. Draw, highlight, blur, add arrows or text. Undo with one tap."}
      </p>
      <div className="flex flex-wrap gap-2">
        <FileInput
          label={da ? "Vælg billede" : "Choose image"}
          accept="image/*"
          onFile={(f) => void onFile(f)}
          inline
        />
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            className={mode === m.id ? primaryBtnClass : secondaryBtnClass}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
        <button
          type="button"
          className={secondaryBtnClass}
          disabled={!canUndo}
          onClick={undo}
        >
          {da ? "Fortryd" : "Undo"}
        </button>
        <button
          type="button"
          className={primaryBtnClass}
          disabled={!ready}
          onClick={() => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const url = canvasPngDataUrl(canvas);
            if (!url) return;
            const a = document.createElement("a");
            a.href = url;
            a.download = "annotated.png";
            a.click();
          }}
        >
          {da ? "Download PNG" : "Download PNG"}
        </button>
      </div>

      {mode === "text" ? (
        <Field
          label={da ? "Tekst (klik på billedet for at placere)" : "Text (click the image to place)"}
        >
          <KitInput
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            placeholder={da ? "Skriv her…" : "Type here…"}
          />
        </Field>
      ) : null}

      <ErrorBanner>{error}</ErrorBanner>
      <canvas
        ref={canvasRef}
        className={`max-w-full rounded-[12px] border border-border bg-[length:16px_16px] bg-[linear-gradient(45deg,#eee_25%,transparent_25%),linear-gradient(-45deg,#eee_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#eee_75%),linear-gradient(-45deg,transparent_75%,#eee_75%)] bg-[position:0_0,0_8px,8px_-8px,-8px_0] ${ready ? "touch-none cursor-crosshair" : "hidden"}`}
        onPointerDown={(e) => {
          const canvas = canvasRef.current;
          const ctx = canvas?.getContext("2d");
          if (!canvas || !ctx || !ready) return;
          const p = pos(e);

          if (mode === "text") {
            if (!textValue.trim()) return;
            pushHistory(ctx, canvas);
            ctx.fillStyle = "#e11d48";
            ctx.font = `bold ${Math.max(16, Math.round(canvas.width / 28))}px system-ui,sans-serif`;
            ctx.fillText(textValue.trim(), p.x, p.y);
            return;
          }

          drawing.current = true;
          canvas.setPointerCapture(e.pointerId);
          start.current = p;
          pushHistory(ctx, canvas);

          if (mode === "pen") {
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = "#e11d48";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
          } else if (mode === "highlight") {
            ctx.globalCompositeOperation = "multiply";
            ctx.strokeStyle = "rgba(250, 204, 21, 0.85)";
            ctx.lineWidth = 18;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
          } else {
            snapshot.current = ctx.getImageData(
              0,
              0,
              canvas.width,
              canvas.height,
            );
          }
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const canvas = canvasRef.current;
          const ctx = canvas?.getContext("2d");
          if (!canvas || !ctx) return;
          const p = pos(e);
          if (mode === "pen" || mode === "highlight") {
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
            return;
          }
          if (!start.current || !snapshot.current) return;
          ctx.putImageData(snapshot.current, 0, 0);
          ctx.save();
          ctx.globalCompositeOperation = "source-over";
          ctx.strokeStyle = "rgba(0,0,0,0.45)";
          ctx.lineWidth = 1;
          ctx.setLineDash([6, 4]);
          if (mode === "blur") {
            ctx.strokeRect(
              start.current.x,
              start.current.y,
              p.x - start.current.x,
              p.y - start.current.y,
            );
          } else {
            ctx.beginPath();
            ctx.moveTo(start.current.x, start.current.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
          ctx.restore();
        }}
        onPointerUp={(e) => {
          if (!drawing.current) return;
          drawing.current = false;
          const canvas = canvasRef.current;
          const ctx = canvas?.getContext("2d");
          if (!canvas || !ctx || !start.current) return;
          const p = pos(e);
          if (mode === "blur" && snapshot.current) {
            ctx.putImageData(snapshot.current, 0, 0);
            applyBlurRect(ctx, start.current.x, start.current.y, p.x, p.y);
          } else if (mode === "arrow" && snapshot.current) {
            ctx.putImageData(snapshot.current, 0, 0);
            drawArrow(ctx, start.current.x, start.current.y, p.x, p.y);
          }
          // Highlight uses multiply; always restore so later strokes look normal.
          ctx.globalCompositeOperation = "source-over";
          ctx.setLineDash([]);
          start.current = null;
          snapshot.current = null;
        }}
        onPointerCancel={() => {
          drawing.current = false;
          const canvas = canvasRef.current;
          const ctx = canvas?.getContext("2d");
          if (ctx) {
            ctx.globalCompositeOperation = "source-over";
            ctx.setLineDash([]);
          }
          if (ctx && snapshot.current) {
            ctx.putImageData(snapshot.current, 0, 0);
          }
          start.current = null;
          snapshot.current = null;
        }}
      />
    </div>
  );
}

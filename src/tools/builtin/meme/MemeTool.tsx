"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Field,
  KitInput,
  KitSelect,
  fileInputClass,
  primaryBtnClass,
  secondaryBtnClass,
} from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  MEME_TEMPLATES,
  drawMemeText,
  drawTemplateBase,
  wrapText,
  type MemeTemplateId,
} from "./calc";

const W = 800;
const H = 800;

export function MemeTool() {
  const { locale } = useLanguage();
  const da = locale === "da";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uploadRef = useRef<HTMLImageElement | null>(null);

  const [templateId, setTemplateId] = useState<MemeTemplateId>("simple");
  const [topText, setTopText] = useState(
    da ? "NÅR DU ENDELIG HAR FRI" : "WHEN YOU FINALLY CLOCK OUT",
  );
  const [bottomText, setBottomText] = useState(
    da ? "MEN CHEFEN SKRIVER ALLIGEVEL" : "BUT THE BOSS STILL TEXTS",
  );
  const [fontSize, setFontSize] = useState(48);
  const [hasUpload, setHasUpload] = useState(false);

  const template = useMemo(
    () => MEME_TEMPLATES.find((t) => t.id === templateId) ?? MEME_TEMPLATES[0]!,
    [templateId],
  );

  function redraw() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    canvas.width = W;
    canvas.height = H;

    if (uploadRef.current && hasUpload) {
      const img = uploadRef.current;
      const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
    } else {
      drawTemplateBase(ctx, W, H, template);
    }

    const pad = 28;
    const maxW = W - pad * 2;
    drawMemeText(ctx, topText, W / 2, pad, maxW, fontSize, "center");
    if (bottomText.trim()) {
      ctx.font = `bold ${fontSize}px Impact, Haettenschweiler, "Arial Black", sans-serif`;
      const lineCount = Math.max(
        1,
        wrapText(ctx, bottomText.toUpperCase(), maxW).length,
      );
      drawMemeText(
        ctx,
        bottomText,
        W / 2,
        H - pad - fontSize * 1.15 * lineCount,
        maxW,
        fontSize,
        "center",
      );
    }
  }

  useEffect(() => {
    redraw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templateId, topText, bottomText, fontSize, hasUpload, da]);

  async function onUpload(file: File | null) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("image"));
      img.src = url;
    });
    if (uploadRef.current?.src.startsWith("blob:")) {
      URL.revokeObjectURL(uploadRef.current.src);
    }
    uploadRef.current = img;
    setHasUpload(true);
    setTemplateId("blank");
  }

  function clearUpload() {
    if (uploadRef.current?.src.startsWith("blob:")) {
      URL.revokeObjectURL(uploadRef.current.src);
    }
    uploadRef.current = null;
    setHasUpload(false);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <p className="text-sm text-muted">
        {da
          ? "Lav en meme med skabelon eller dit eget billede. Teksten opdateres live. Skabelonerne er tegnet her i Kit (ingen copyrightede fotos)."
          : "Make a meme with a template or your own image. Text updates live. Templates are drawn in Kit (no copyrighted photos)."}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={da ? "Skabelon" : "Template"}>
          <KitSelect
            value={templateId}
            onChange={(e) => {
              const next = e.target.value as MemeTemplateId;
              setTemplateId(next);
              // Template art is hidden while an upload is active.
              if (hasUpload) clearUpload();
            }}
          >
            {MEME_TEMPLATES.map((t) => (
              <option key={t.id} value={t.id}>
                {da ? t.nameDa : t.nameEn}
              </option>
            ))}
          </KitSelect>
        </Field>
        <Field label={da ? "Eller upload billede" : "Or upload image"}>
          <input
            type="file"
            accept="image/*"
            className={fileInputClass}
            onChange={(e) => {
              const f = e.target.files?.[0] ?? null;
              e.target.value = "";
              void onUpload(f);
            }}
          />
        </Field>
      </div>
      <p className="text-xs text-muted">
        {da ? template.hintDa : template.hintEn}
      </p>

      <Field label={da ? "Tekst øverst" : "Top text"}>
        <KitInput value={topText} onChange={(e) => setTopText(e.target.value)} />
      </Field>
      <Field label={da ? "Tekst nederst" : "Bottom text"}>
        <KitInput
          value={bottomText}
          onChange={(e) => setBottomText(e.target.value)}
        />
      </Field>
      <Field label={da ? `Skriftstørrelse: ${fontSize}` : `Font size: ${fontSize}`}>
        <input
          type="range"
          min={24}
          max={72}
          value={fontSize}
          className="kit-range w-full"
          onChange={(e) => setFontSize(Number(e.target.value))}
        />
      </Field>

      <canvas
        ref={canvasRef}
        className="mx-auto max-w-full rounded-[12px] border border-border"
        width={W}
        height={H}
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={primaryBtnClass}
          onClick={() => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const a = document.createElement("a");
            a.href = canvas.toDataURL("image/png");
            a.download = "meme.png";
            a.click();
          }}
        >
          {da ? "Download PNG" : "Download PNG"}
        </button>
        {hasUpload ? (
          <button type="button" className={secondaryBtnClass} onClick={clearUpload}>
            {da ? "Fjern upload" : "Remove upload"}
          </button>
        ) : null}
      </div>
    </div>
  );
}

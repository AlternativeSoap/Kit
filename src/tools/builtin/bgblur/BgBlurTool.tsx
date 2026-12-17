"use client";

import { useEffect, useRef, useState } from "react";
import {
  ErrorBanner,
  Field,
  fileInputClass,
  primaryBtnClass,
  secondaryBtnClass,
} from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { downloadBlob, formatBytes } from "../media/canvas";
import { ProgressBar } from "../media/ProgressBar";
import {
  CdnLoadError,
  composeBackgroundBlur,
  runSubjectRemoval,
} from "../media/subjectMask";

export function BgBlurTool() {
  const { locale } = useLanguage();
  const da = locale === "da";

  const [preview, setPreview] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [fgBlob, setFgBlob] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState("image");
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [blurPx, setBlurPx] = useState(12);
  const [info, setInfo] = useState<string | null>(null);

  const previewRef = useRef<string | null>(null);
  const resultRef = useRef<string | null>(null);
  const runIdRef = useRef(0);
  const composeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function releaseUrls() {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    if (resultRef.current) URL.revokeObjectURL(resultRef.current);
    previewRef.current = null;
    resultRef.current = null;
    setPreview(null);
    setResultUrl(null);
    setResultBlob(null);
  }

  useEffect(
    () => () => {
      runIdRef.current += 1;
      if (composeTimer.current) clearTimeout(composeTimer.current);
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
      if (resultRef.current) URL.revokeObjectURL(resultRef.current);
    },
    [],
  );

  async function recomposite(file: File, foreground: Blob, amount: number) {
    const blob = await composeBackgroundBlur(file, foreground, amount);
    if (resultRef.current) URL.revokeObjectURL(resultRef.current);
    const url = URL.createObjectURL(blob);
    resultRef.current = url;
    setResultBlob(blob);
    setResultUrl(url);
    setInfo(
      da
        ? `Slør ${amount} px · ${formatBytes(blob.size)}`
        : `Blur ${amount} px · ${formatBytes(blob.size)}`,
    );
  }

  useEffect(() => {
    if (!sourceFile || !fgBlob || busy) return;
    if (composeTimer.current) clearTimeout(composeTimer.current);
    composeTimer.current = setTimeout(() => {
      void recomposite(sourceFile, fgBlob, blurPx).catch(() => {
        setError(
          da
            ? "Kunne ikke opdatere sløret."
            : "Could not update the blur.",
        );
      });
    }, 120);
    return () => {
      if (composeTimer.current) clearTimeout(composeTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blurPx, fgBlob, sourceFile]);

  async function processFile(file: File) {
    const runId = ++runIdRef.current;
    const stale = () => runIdRef.current !== runId;
    setBusy(true);
    setProgress(4);
    setStatus(da ? "Finder motiv…" : "Finding subject…");
    setError(null);
    setFgBlob(null);
    setResultBlob(null);
    setResultUrl(null);

    try {
      const result = await runSubjectRemoval({
        file,
        outputType: "foreground",
        isStale: stale,
        onProgress: (p, downloading) => {
          setStatus(
            downloading
              ? da
                ? "Henter model…"
                : "Downloading model…"
              : da
                ? "Finder motiv…"
                : "Finding subject…",
          );
          setProgress(p);
        },
        onStatusEdge: (_edge, attempt) => {
          setProgress(8 + attempt * 8);
        },
      });
      if (stale()) return;
      setFgBlob(result.blob);
      setProgress(100);
      setStatus(null);
      await recomposite(file, result.blob, blurPx);
    } catch (err) {
      if (stale()) return;
      if (err instanceof Error && err.message === "cancelled") return;
      setError(
        err instanceof CdnLoadError
          ? da
            ? "Kunne ikke hente modellen. Tjek netværket."
            : "Could not download the model. Check your network."
          : da
            ? "Kunne ikke finde motivet. Prøv et andet billede."
            : "Could not find the subject. Try another image.",
      );
      setProgress(0);
      setStatus(null);
    } finally {
      if (!stale()) setBusy(false);
    }
  }

  async function onFile(file: File | null) {
    if (busy) return;
    releaseUrls();
    setSourceFile(null);
    setFgBlob(null);
    setError(null);
    setInfo(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError(da ? "Vælg et billede." : "Choose an image.");
      return;
    }
    setFileName(file.name.replace(/\.[^.]+$/, "") || "image");
    setSourceFile(file);
    const previewUrl = URL.createObjectURL(file);
    previewRef.current = previewUrl;
    setPreview(previewUrl);
    await processFile(file);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <p className="text-sm text-muted">
        {da
          ? "Finder automatisk motivet og slører baggrunden. Juster styrken live. Resultatet er bedst ved tydeligt motiv. Kører lokalt i browseren."
          : "Automatically finds the subject and blurs the background. Adjust strength live. Works best with a clear subject. Runs locally in your browser."}
      </p>

      <Field label={da ? "Vælg billede" : "Choose image"}>
        <input
          type="file"
          accept="image/*"
          disabled={busy}
          className={fileInputClass}
          onChange={(e) => {
            const file = e.target.files?.[0] ?? null;
            e.target.value = "";
            void onFile(file);
          }}
        />
      </Field>

      <Field
        label={da ? `Slørstyrke: ${blurPx} px` : `Blur amount: ${blurPx} px`}
      >
        <input
          type="range"
          min={0}
          max={40}
          step={1}
          value={blurPx}
          disabled={!fgBlob || busy}
          className="kit-range w-full"
          onChange={(e) => setBlurPx(Number(e.target.value))}
        />
      </Field>

      <div className="flex flex-wrap gap-2">
        {busy ? (
          <button
            type="button"
            className={secondaryBtnClass}
            onClick={() => {
              runIdRef.current += 1;
              setBusy(false);
              setStatus(null);
            }}
          >
            {da ? "Annullér" : "Cancel"}
          </button>
        ) : null}
        {!busy && sourceFile && !fgBlob ? (
          <button
            type="button"
            className={primaryBtnClass}
            onClick={() => void processFile(sourceFile)}
          >
            {da ? "Prøv igen" : "Retry"}
          </button>
        ) : null}
        {preview ? (
          <button
            type="button"
            className={secondaryBtnClass}
            disabled={busy}
            onClick={() => {
              runIdRef.current += 1;
              releaseUrls();
              setSourceFile(null);
              setFgBlob(null);
              setInfo(null);
              setError(null);
              setFileName("image");
            }}
          >
            {da ? "Ryd" : "Clear"}
          </button>
        ) : null}
      </div>

      {busy ? (
        <ProgressBar
          value={progress}
          label={status ?? (da ? "Arbejder…" : "Working…")}
        />
      ) : null}
      {error ? <ErrorBanner>{error}</ErrorBanner> : null}
      {info ? <p className="text-sm font-medium text-foreground">{info}</p> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="overflow-hidden rounded-[12px] border border-border bg-overlay p-3">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">
            {da ? "Original" : "Original"}
          </p>
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview}
              alt=""
              className="mx-auto max-h-72 max-w-full object-contain"
            />
          ) : (
            <p className="flex h-40 items-center justify-center text-sm text-muted">
              {da ? "Intet billede endnu." : "No image yet."}
            </p>
          )}
        </div>
        <div className="overflow-hidden rounded-[12px] border border-border bg-overlay p-3">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">
            {da ? "Resultat" : "Result"}
          </p>
          {resultUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resultUrl}
              alt=""
              className="mx-auto max-h-72 max-w-full object-contain"
            />
          ) : (
            <p className="flex h-40 items-center justify-center text-sm text-muted">
              {da ? "Venter på resultat." : "Waiting for result."}
            </p>
          )}
        </div>
      </div>

      {resultBlob ? (
        <button
          type="button"
          className={primaryBtnClass}
          onClick={() => downloadBlob(resultBlob, `${fileName}-blur.png`)}
        >
          {da ? "Download PNG" : "Download PNG"}
        </button>
      ) : null}
    </div>
  );
}

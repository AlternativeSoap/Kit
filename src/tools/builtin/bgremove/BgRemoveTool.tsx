"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ErrorBanner,
  Field,
  Segmented,
  fileInputClass,
  primaryBtnClass,
  secondaryBtnClass,
} from "@/components/tools/ui";
import { useDictionary } from "@/i18n/LanguageProvider";
import { downloadBlob, formatBytes } from "../media/canvas";
import { ProgressBar } from "../media/ProgressBar";
import { CdnLoadError, runSubjectRemoval } from "../media/subjectMask";

type PreviewBg = "checker" | "white" | "black";

const BG_STYLES: Record<PreviewBg, CSSProperties> = {
  checker: {
    backgroundColor: "#ffffff",
    backgroundImage:
      "linear-gradient(45deg,#e5e5e5 25%,transparent 25%,transparent 75%,#e5e5e5 75%),linear-gradient(45deg,#e5e5e5 25%,transparent 25%,transparent 75%,#e5e5e5 75%)",
    backgroundSize: "16px 16px",
    backgroundPosition: "0 0, 8px 8px",
  },
  white: { backgroundColor: "#ffffff" },
  black: { backgroundColor: "#000000" },
};

export function BgRemoveTool() {
  const dictionary = useDictionary();
  const t = dictionary.bgremoveTool;
  const [preview, setPreview] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cancelled, setCancelled] = useState(false);
  const [fileName, setFileName] = useState("image");
  const [info, setInfo] = useState<string | null>(null);
  const [previewBg, setPreviewBg] = useState<PreviewBg>("checker");
  const [sourceFile, setSourceFile] = useState<File | null>(null);

  const previewRef = useRef<string | null>(null);
  const resultRef = useRef<string | null>(null);
  const runIdRef = useRef(0);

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
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
      if (resultRef.current) URL.revokeObjectURL(resultRef.current);
    },
    [],
  );

  function resetStatus() {
    setError(null);
    setInfo(null);
    setStatus(null);
    setCancelled(false);
    setProgress(0);
  }

  function cancel() {
    if (!busy) return;
    runIdRef.current += 1;
    setBusy(false);
    setProgress(0);
    setStatus(null);
    setCancelled(true);
  }

  function clearImage() {
    runIdRef.current += 1;
    releaseUrls();
    resetStatus();
    setBusy(false);
    setFileName("image");
    setSourceFile(null);
  }

  async function processFile(file: File) {
    const runId = ++runIdRef.current;
    const stale = () => runIdRef.current !== runId;

    setBusy(true);
    setProgress(4);
    setStatus(t.loadingModel);
    try {
      const result = await runSubjectRemoval({
        file,
        outputType: "foreground",
        isStale: stale,
        onProgress: (p, downloading) => {
          setStatus(downloading ? t.loadingModel : t.working);
          setProgress(p);
        },
        onStatusEdge: (maxEdge, attempt) => {
          setStatus(
            attempt === 0
              ? t.preparing
              : t.retrySmaller.replace("{px}", String(maxEdge)),
          );
          setProgress(8 + attempt * 8);
        },
      });
      if (stale()) return;

      if (resultRef.current) URL.revokeObjectURL(resultRef.current);
      const url = URL.createObjectURL(result.blob);
      resultRef.current = url;
      setResultBlob(result.blob);
      setResultUrl(url);
      setProgress(100);
      setStatus(null);
      const scaleNote = result.scaled
        ? ` · ${result.width}×${result.height}`
        : "";
      setInfo(
        `${formatBytes(file.size)} → ${formatBytes(result.blob.size)}${scaleNote}`,
      );
    } catch (err) {
      if (stale()) return;
      if (err instanceof Error && err.message === "cancelled") return;
      setError(err instanceof CdnLoadError ? t.cdnError : t.processError);
      setProgress(0);
      setStatus(null);
    } finally {
      if (!stale()) setBusy(false);
    }
  }

  async function onFile(file: File | null) {
    if (busy) return;
    resetStatus();
    releaseUrls();
    setSourceFile(null);
    if (!file) return;
    if (
      !file.type.startsWith("image/") &&
      !/\.(heic|heif|avif|webp|png|jpe?g|gif|bmp)$/i.test(file.name)
    ) {
      setError(t.invalidImage);
      return;
    }

    setFileName(file.name.replace(/\.[^.]+$/, "") || "image");
    setSourceFile(file);
    const previewUrl = URL.createObjectURL(file);
    previewRef.current = previewUrl;
    setPreview(previewUrl);
    await processFile(file);
  }

  function download() {
    if (!resultBlob) return;
    downloadBlob(resultBlob, `${fileName}-no-bg.png`);
  }

  const bgOptions: { id: PreviewBg; label: string }[] = [
    { id: "checker", label: t.bgChecker },
    { id: "white", label: t.bgWhite },
    { id: "black", label: t.bgBlack },
  ];

  const hasImage = Boolean(preview);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <p className="text-sm text-muted">{t.intro}</p>
      <p className="text-xs text-muted">{t.note}</p>
      <p className="text-xs text-muted">{t.firstUseNote}</p>

      <Field label={t.pickImage}>
        <input
          type="file"
          accept="image/*,.heic,.heif,.avif,.webp"
          disabled={busy}
          className={fileInputClass}
          onChange={(e) => {
            const file = e.target.files?.[0] ?? null;
            e.target.value = "";
            void onFile(file);
          }}
        />
      </Field>

      <div className="flex flex-wrap gap-2">
        {busy ? (
          <button type="button" onClick={cancel} className={secondaryBtnClass}>
            {t.cancel}
          </button>
        ) : null}
        {!busy && sourceFile && !resultBlob ? (
          <button
            type="button"
            onClick={() => void processFile(sourceFile)}
            className={primaryBtnClass}
          >
            {t.retry}
          </button>
        ) : null}
        {hasImage ? (
          <button
            type="button"
            disabled={busy}
            onClick={clearImage}
            className={secondaryBtnClass}
          >
            {t.clearImage}
          </button>
        ) : null}
      </div>

      {busy || (progress > 0 && !resultUrl) ? (
        <ProgressBar
          value={progress}
          label={status ?? (busy ? t.working : t.progress)}
        />
      ) : null}

      {cancelled ? <p className="text-sm text-muted">{t.cancelled}</p> : null}
      {error ? <ErrorBanner>{error}</ErrorBanner> : null}
      {info ? <p className="text-sm font-medium text-foreground">{info}</p> : null}

      <div className="space-y-1.5">
        <span className="block text-sm font-medium text-foreground">
          {t.previewBackground}
        </span>
        <Segmented
          ariaLabel={t.previewBackground}
          value={previewBg}
          options={bgOptions}
          onChange={setPreviewBg}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="overflow-hidden rounded-[12px] border border-border bg-overlay p-3">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">
            {t.original}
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
              {t.empty}
            </p>
          )}
        </div>
        <div
          className="overflow-hidden rounded-[12px] border border-border p-3"
          style={BG_STYLES[previewBg]}
        >
          <p
            className={`mb-2 text-xs font-medium uppercase tracking-wide ${
              previewBg === "black" ? "text-on-accent/70" : "text-muted"
            }`}
          >
            {t.result}
          </p>
          {resultUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resultUrl}
              alt=""
              className="mx-auto max-h-72 max-w-full object-contain"
            />
          ) : (
            <p className="flex h-40 items-center justify-center bg-surface/80 text-sm text-muted">
              {t.emptyResult}
            </p>
          )}
        </div>
      </div>

      {resultBlob ? (
        <button type="button" onClick={download} className={primaryBtnClass}>
          {t.download}
        </button>
      ) : null}
    </div>
  );
}

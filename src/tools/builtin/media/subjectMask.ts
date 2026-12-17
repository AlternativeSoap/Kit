import { CdnLoadError, importFromUrl } from "@/lib/cdnImport";
import { loadImageFromFile } from "./canvas";

const PACKAGE = "@imgly/background-removal@1.7.0";
const PACKAGE_ESM = `https://cdn.jsdelivr.net/npm/${PACKAGE}/+esm`;
export const IMGLY_PUBLIC_PATH =
  "https://staticimgly.com/@imgly/background-removal-data/1.7.0/dist/";

export const MAX_EDGES = [2048, 1600, 1280, 1024] as const;

export type RemoveOutputType = "foreground" | "background" | "mask";

type RemoveConfig = {
  publicPath?: string;
  model?: "isnet" | "isnet_fp16" | "isnet_quint8";
  device?: "cpu" | "gpu";
  proxyToWorker?: boolean;
  debug?: boolean;
  progress?: (key: string, current: number, total: number) => void;
  output?: {
    format?: "image/png" | "image/jpeg" | "image/webp";
    quality?: number;
    type?: RemoveOutputType;
  };
};

type RemoveModule = {
  default?: (
    image: Blob | File | ImageData | ImageBitmap,
    config?: RemoveConfig,
  ) => Promise<Blob>;
  removeBackground?: (
    image: Blob | File | ImageData | ImageBitmap,
    config?: RemoveConfig,
  ) => Promise<Blob>;
};

export type RemoveFn = NonNullable<RemoveModule["removeBackground"]>;

let removeFnPromise: Promise<RemoveFn> | null = null;

export function loadRemoveBackground(): Promise<RemoveFn> {
  if (!removeFnPromise) {
    removeFnPromise = importFromUrl<RemoveModule>(PACKAGE_ESM).then((mod) => {
      const fn = mod.removeBackground ?? mod.default;
      if (!fn) throw new Error("Background remover export missing");
      return fn;
    });
  }
  return removeFnPromise;
}

export async function prepareImageBlob(
  file: File,
  maxEdge: number,
): Promise<{ blob: Blob; scaled: boolean; width: number; height: number }> {
  const { img, objectUrl } = await loadImageFromFile(file);
  try {
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    const scale = Math.min(1, maxEdge / Math.max(w, h));
    const tw = Math.max(1, Math.round(w * scale));
    const th = Math.max(1, Math.round(h * scale));
    const canvas = document.createElement("canvas");
    canvas.width = tw;
    canvas.height = th;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas not available");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, tw, th);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("Encode failed"))),
        "image/png",
      );
    });
    return { blob, scaled: scale < 0.999, width: tw, height: th };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export type SubjectRunOptions = {
  file: File;
  outputType?: RemoveOutputType;
  isStale?: () => boolean;
  onProgress?: (progress: number, downloading: boolean) => void;
  onStatusEdge?: (maxEdge: number, attempt: number) => void;
};

export async function runSubjectRemoval({
  file,
  outputType = "foreground",
  isStale,
  onProgress,
  onStatusEdge,
}: SubjectRunOptions): Promise<{
  blob: Blob;
  width: number;
  height: number;
  scaled: boolean;
}> {
  const removeBackground = await loadRemoveBackground();
  if (isStale?.()) throw new Error("cancelled");

  let lastError: unknown = null;
  for (let i = 0; i < MAX_EDGES.length; i++) {
    if (isStale?.()) throw new Error("cancelled");
    const maxEdge = MAX_EDGES[i]!;
    onStatusEdge?.(maxEdge, i);

    let prepared: Awaited<ReturnType<typeof prepareImageBlob>>;
    try {
      prepared = await prepareImageBlob(file, maxEdge);
    } catch (err) {
      lastError = err;
      continue;
    }
    if (isStale?.()) throw new Error("cancelled");

    try {
      const blob = await removeBackground(prepared.blob, {
        publicPath: IMGLY_PUBLIC_PATH,
        model: "isnet_quint8",
        device: "cpu",
        proxyToWorker: true,
        output: { format: "image/png", type: outputType },
        progress: (key, current, total) => {
          if (isStale?.()) return;
          const ratio = total > 0 ? current / total : 0;
          const downloading = /download|fetch|wasm|model|ort/i.test(key);
          onProgress?.(Math.min(96, 20 + Math.round(ratio * 76)), downloading);
        },
      });
      if (isStale?.()) throw new Error("cancelled");
      return {
        blob,
        width: prepared.width,
        height: prepared.height,
        scaled: prepared.scaled,
      };
    } catch (err) {
      lastError = err;
    }
  }

  if (lastError instanceof CdnLoadError) throw lastError;
  throw lastError instanceof Error
    ? lastError
    : new Error("Subject removal failed");
}

/** Stack blurred source under cut-out subject for background blur. */
export async function composeBackgroundBlur(
  sourceFile: File,
  foregroundBlob: Blob,
  blurPx: number,
): Promise<Blob> {
  const { img: source, objectUrl: sourceUrl } =
    await loadImageFromFile(sourceFile);
  const fgUrl = URL.createObjectURL(foregroundBlob);
  try {
    const fg = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("foreground"));
      image.src = fgUrl;
    });

    const w = fg.naturalWidth || fg.width;
    const h = fg.naturalHeight || fg.height;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas not available");

    const radius = Math.max(0, Math.min(48, blurPx));
    // Draw blurred source first, then the cut-out subject on top so the
    // subject stays sharp. Soft edges from the blur filter may still show
    // slightly around the silhouette.
    ctx.filter = radius > 0 ? `blur(${radius}px)` : "none";
    ctx.drawImage(source, 0, 0, w, h);
    ctx.filter = "none";
    ctx.drawImage(fg, 0, 0, w, h);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("Encode failed"))),
        "image/png",
      );
    });
  } finally {
    URL.revokeObjectURL(sourceUrl);
    URL.revokeObjectURL(fgUrl);
  }
}

export { CdnLoadError };

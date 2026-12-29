"use client";

import { useEffect, useRef, useState } from "react";
import { CopyButton } from "@/components/tools/CopyButton";
import { primaryBtnClass, secondaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";

type Detector = {
  detect: (source: CanvasImageSource) => Promise<{ rawValue: string }[]>;
};

export function QrScanTool() {
  const { locale } = useLanguage();
  const da = locale === "da";
  const videoRef = useRef<HTMLVideoElement>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    return () => {
      const stream = videoRef.current?.srcObject as MediaStream | undefined;
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  async function start() {
    setError("");
    setValue("");
    const DetectorCtor = (
      window as Window & { BarcodeDetector?: new (opts: { formats: string[] }) => Detector }
    ).BarcodeDetector;
    if (!DetectorCtor) {
      setError(
        da
          ? "Denne browser kan ikke scanne QR-koder. Prøv Chrome eller Edge, eller indtast koden manuelt."
          : "This browser cannot scan QR codes. Try Chrome or Edge, or type the code yourself.",
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setRunning(true);
      const detector = new DetectorCtor({ formats: ["qr_code"] });
      const tick = async () => {
        if (!videoRef.current || videoRef.current.readyState < 2) {
          requestAnimationFrame(() => void tick());
          return;
        }
        try {
          const codes = await detector.detect(videoRef.current);
          if (codes[0]?.rawValue) {
            setValue(codes[0].rawValue);
            stream.getTracks().forEach((track) => track.stop());
            setRunning(false);
            return;
          }
        } catch {
          // Keep scanning.
        }
        requestAnimationFrame(() => void tick());
      };
      void tick();
    } catch {
      setError(
        da
          ? "Kameraet kunne ikke åbnes. Tillad kameraadgang og prøv igen."
          : "The camera could not be opened. Allow camera access and try again.",
      );
    }
  }

  function stop() {
    const stream = videoRef.current?.srcObject as MediaStream | undefined;
    stream?.getTracks().forEach((track) => track.stop());
    setRunning(false);
  }

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <p className="text-sm text-muted">
        {da
          ? "Scan en QR-kode med kameraet. Billedet bliver på enheden."
          : "Scan a QR code with the camera. The image stays on the device."}
      </p>
      <video
        ref={videoRef}
        className="aspect-video w-full rounded-[12px] bg-black"
        muted
        playsInline
      />
      <div className="flex flex-wrap gap-2">
        <button type="button" className={primaryBtnClass} onClick={() => void start()}>
          {da ? "Start scanning" : "Start scanning"}
        </button>
        {running ? (
          <button type="button" className={secondaryBtnClass} onClick={stop}>
            {da ? "Stop" : "Stop"}
          </button>
        ) : null}
      </div>
      {error ? <p className="text-sm text-foreground">{error}</p> : null}
      {value ? (
        <div className="rounded-[12px] border border-border bg-surface px-4 py-3">
          <p className="break-all text-sm">{value}</p>
          <div className="mt-2">
            <CopyButton
              value={value}
              label={da ? "Kopiér" : "Copy"}
              copiedLabel={da ? "Kopieret" : "Copied"}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { useSuiteTab } from "@/hooks/useSuiteTab";
import { Segmented } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { AnnotateTool } from "./annotate/AnnotateTool";
import { BgBlurTool } from "./bgblur/BgBlurTool";
import { BgRemoveTool } from "./bgremove/BgRemoveTool";
import { ExifStripTool } from "./exifstrip/ExifStripTool";
import { ImageTool, type ImageToolMode } from "./media/ImageTool";

type ImageTab =
  | ImageToolMode
  | "annotate"
  | "exifstrip"
  | "bgremove"
  | "bgblur";

const TABS: ImageTab[] = [
  "crop",
  "resize",
  "compress",
  "convert",
  "rotate",
  "bgremove",
  "bgblur",
  "annotate",
  "exifstrip",
];

function resolveTab(initial?: string): ImageTab {
  return TABS.includes(initial as ImageTab)
    ? (initial as ImageTab)
    : "compress";
}

export function ImageSuiteTool({
  initial = "compress",
}: {
  initial?: string;
}) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const [tab, setTab] = useSuiteTab("image", TABS, resolveTab(initial));

  useEffect(() => {
    setTab(resolveTab(initial));
  }, [initial, setTab]);

  const options: { id: ImageTab; label: string }[] = [
    { id: "crop", label: da ? "Beskær" : "Crop" },
    { id: "resize", label: da ? "Størrelse" : "Resize" },
    { id: "compress", label: da ? "Komprimér" : "Compress" },
    { id: "convert", label: da ? "Konvertér" : "Convert" },
    { id: "rotate", label: da ? "Rotér" : "Rotate" },
    { id: "bgremove", label: da ? "Fjern baggrund" : "Remove BG" },
    { id: "bgblur", label: da ? "Slør baggrund" : "Blur BG" },
    { id: "annotate", label: da ? "Annotér" : "Annotate" },
    { id: "exifstrip", label: da ? "Metadata" : "Metadata" },
  ];

  const imageMode =
    tab === "annotate" ||
    tab === "exifstrip" ||
    tab === "bgremove" ||
    tab === "bgblur"
      ? null
      : (tab as ImageToolMode);

  return (
    <div className="space-y-6">
      <Segmented
        value={tab}
        onChange={setTab}
        ariaLabel={da ? "Billedværktøj" : "Image tool"}
        options={options}
      />
      {imageMode ? (
        <ImageTool mode={imageMode} allowModeSwitch={false} />
      ) : null}
      {tab === "bgremove" ? <BgRemoveTool /> : null}
      {tab === "bgblur" ? <BgBlurTool /> : null}
      {tab === "annotate" ? <AnnotateTool /> : null}
      {tab === "exifstrip" ? <ExifStripTool /> : null}
    </div>
  );
}

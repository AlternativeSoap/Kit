export type MemeTemplateId =
  | "blank"
  | "distracted"
  | "drake"
  | "buttons"
  | "expanding"
  | "change"
  | "simple"
  | "two_panels"
  | "three_panels";

export type MemeTemplate = {
  id: MemeTemplateId;
  nameDa: string;
  nameEn: string;
  /** Drawn procedurally — no copyrighted photos */
  kind: "blank" | "panels" | "split";
  panels?: number;
  hintDa: string;
  hintEn: string;
};

export const MEME_TEMPLATES: readonly MemeTemplate[] = [
  {
    id: "blank",
    nameDa: "Tom baggrund",
    nameEn: "Blank background",
    kind: "blank",
    hintDa: "Upload dit eget billede, eller brug den tomme flade.",
    hintEn: "Upload your own image, or use the blank canvas.",
  },
  {
    id: "simple",
    nameDa: "Klassisk top/bund",
    nameEn: "Classic top/bottom",
    kind: "blank",
    hintDa: "Grå flade til Impact-tekst øverst og nederst.",
    hintEn: "Grey field for Impact-style text at top and bottom.",
  },
  {
    id: "two_panels",
    nameDa: "To paneler",
    nameEn: "Two panels",
    kind: "panels",
    panels: 2,
    hintDa: "To paneler som layout. Tekst er stadig kun øverst og nederst.",
    hintEn: "Two panels as layout. Text is still only top and bottom.",
  },
  {
    id: "three_panels",
    nameDa: "Tre paneler",
    nameEn: "Three panels",
    kind: "panels",
    panels: 3,
    hintDa: "Tre paneler som layout. Tekst er stadig kun øverst og nederst.",
    hintEn: "Three panels as layout. Text is still only top and bottom.",
  },
  {
    id: "drake",
    nameDa: "Nej / Ja",
    nameEn: "No / Yes",
    kind: "split",
    hintDa: "Øverste panel afvises, nederste vælges.",
    hintEn: "Top panel rejected, bottom panel chosen.",
  },
  {
    id: "buttons",
    nameDa: "To knapper",
    nameEn: "Two buttons",
    kind: "split",
    hintDa: "Svært valg mellem to muligheder.",
    hintEn: "Hard choice between two options.",
  },
  {
    id: "expanding",
    nameDa: "Stigende hjerne",
    nameEn: "Expanding brain",
    kind: "panels",
    panels: 4,
    hintDa: "Fire niveauer af 'smarte' ideer.",
    hintEn: "Four levels of increasingly 'smart' ideas.",
  },
  {
    id: "change",
    nameDa: "Skift min mening",
    nameEn: "Change my mind",
    kind: "blank",
    hintDa: "Én påstand øverst, plakat-stil.",
    hintEn: "One claim on top, poster style.",
  },
  {
    id: "distracted",
    nameDa: "Kigger væk",
    nameEn: "Looking away",
    kind: "panels",
    panels: 3,
    hintDa: "Tre paneler som layout. Tekst er stadig kun øverst og nederst.",
    hintEn: "Three panels as layout. Text is still only top and bottom.",
  },
];

export function drawTemplateBase(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  template: MemeTemplate,
) {
  ctx.fillStyle = "#1a1a1a";
  ctx.fillRect(0, 0, width, height);

  if (template.kind === "blank") {
    ctx.fillStyle = "#4a4a4a";
    ctx.fillRect(24, 24, width - 48, height - 48);
    return;
  }

  if (template.kind === "split") {
    ctx.fillStyle = "#2d3748";
    ctx.fillRect(16, 16, width - 32, (height - 40) / 2);
    ctx.fillStyle = "#1a365d";
    ctx.fillRect(16, height / 2 + 4, width - 32, (height - 40) / 2);
    return;
  }

  const panels = template.panels ?? 2;
  const gap = 8;
  const panelH = (height - 32 - gap * (panels - 1)) / panels;
  for (let i = 0; i < panels; i++) {
    const shade = 40 + i * 18;
    ctx.fillStyle = `rgb(${shade},${shade + 10},${shade + 20})`;
    ctx.fillRect(16, 16 + i * (panelH + gap), width - 32, panelH);
  }
}

export function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines: string[] = [];
  let line = words[0]!;
  for (let i = 1; i < words.length; i++) {
    const test = `${line} ${words[i]}`;
    if (ctx.measureText(test).width <= maxWidth) line = test;
    else {
      lines.push(line);
      line = words[i]!;
    }
  }
  lines.push(line);
  return lines;
}

export function drawMemeText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  fontSize: number,
  align: CanvasTextAlign,
) {
  if (!text.trim()) return;
  ctx.font = `bold ${fontSize}px Impact, Haettenschweiler, "Arial Black", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "top";
  ctx.lineJoin = "round";
  ctx.miterLimit = 2;
  const lines = wrapText(ctx, text.toUpperCase(), maxWidth);
  const lineHeight = fontSize * 1.15;
  lines.forEach((line, i) => {
    const ly = y + i * lineHeight;
    ctx.strokeStyle = "#000";
    ctx.lineWidth = Math.max(3, fontSize / 10);
    ctx.strokeText(line, x, ly);
    ctx.fillStyle = "#fff";
    ctx.fillText(line, x, ly);
  });
}

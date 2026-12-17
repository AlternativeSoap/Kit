"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  CodePuzzle,
  LightsPuzzle,
  MemoryPuzzle,
  SlidePuzzle,
  SudokuPuzzle,
} from "./games-a";
import {
  HanoiPuzzle,
  MazePuzzle,
  MinesPuzzle,
  ScramblePuzzle,
  SequencePuzzle,
} from "./games-b";

export type PuzzleId =
  | "slide"
  | "memory"
  | "lights"
  | "code"
  | "sudoku"
  | "mines"
  | "scramble"
  | "sequence"
  | "hanoi"
  | "maze";

const PUZZLES: PuzzleId[] = [
  "slide",
  "memory",
  "lights",
  "code",
  "sudoku",
  "mines",
  "scramble",
  "sequence",
  "hanoi",
  "maze",
];

export function PuzzlesTool({ initial }: { initial?: string }) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const start =
    initial && (PUZZLES as string[]).includes(initial)
      ? (initial as PuzzleId)
      : null;
  const [active, setActive] = useState<PuzzleId | null>(start);

  const meta: Record<
    PuzzleId,
    { nameDa: string; nameEn: string; blurbDa: string; blurbEn: string }
  > = {
    slide: {
      nameDa: "Skydepuslespil",
      nameEn: "Sliding puzzle",
      blurbDa: "Flyt tallene på plads",
      blurbEn: "Slide numbers into place",
    },
    memory: {
      nameDa: "Memory",
      nameEn: "Memory",
      blurbDa: "Find matching par",
      blurbEn: "Find matching pairs",
    },
    lights: {
      nameDa: "Lys ud",
      nameEn: "Lights Out",
      blurbDa: "Sluk alle felter",
      blurbEn: "Turn every light off",
    },
    code: {
      nameDa: "Kodebryder",
      nameEn: "Code breaker",
      blurbDa: "Gæt farvekoden",
      blurbEn: "Crack the color code",
    },
    sudoku: {
      nameDa: "Mini-sudoku",
      nameEn: "Mini sudoku",
      blurbDa: "4×4 logikgitter",
      blurbEn: "4×4 logic grid",
    },
    mines: {
      nameDa: "Minerydning",
      nameEn: "Minesweeper",
      blurbDa: "Undgå minerne",
      blurbEn: "Avoid the mines",
    },
    scramble: {
      nameDa: "Bogstavrod",
      nameEn: "Word scramble",
      blurbDa: "Ret ordet til",
      blurbEn: "Unscramble the word",
    },
    sequence: {
      nameDa: "Talfølge",
      nameEn: "Number sequence",
      blurbDa: "Find næste tal",
      blurbEn: "Find the next number",
    },
    hanoi: {
      nameDa: "Hanói-tårne",
      nameEn: "Tower of Hanoi",
      blurbDa: "Flyt skiverne korrekt",
      blurbEn: "Move the disks correctly",
    },
    maze: {
      nameDa: "Labyrint",
      nameEn: "Maze",
      blurbDa: "Find udgangen",
      blurbEn: "Find the exit",
    },
  };

  const back = () => setActive(null);

  if (active === "slide") return <SlidePuzzle onBack={back} />;
  if (active === "memory") return <MemoryPuzzle onBack={back} />;
  if (active === "lights") return <LightsPuzzle onBack={back} />;
  if (active === "code") return <CodePuzzle onBack={back} />;
  if (active === "sudoku") return <SudokuPuzzle onBack={back} />;
  if (active === "mines") return <MinesPuzzle onBack={back} />;
  if (active === "scramble") return <ScramblePuzzle onBack={back} />;
  if (active === "sequence") return <SequencePuzzle onBack={back} />;
  if (active === "hanoi") return <HanoiPuzzle onBack={back} />;
  if (active === "maze") return <MazePuzzle onBack={back} />;

  return (
    <div className="kit-tool mx-auto max-w-lg space-y-4">
      <p className="text-sm leading-relaxed text-muted">
        {da
          ? "Ti korte puslespil. Vælg et, løs det, og kom tilbage efter flere."
          : "Ten short puzzles. Pick one, solve it, then come back for more."}
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {PUZZLES.map((id) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => setActive(id)}
              className="flex w-full flex-col items-start rounded-[12px] border border-border bg-surface px-3.5 py-3 text-left transition-[background-color,transform] duration-150 hover:bg-overlay active:scale-[0.99]"
            >
              <span className="text-sm font-medium text-foreground">
                {da ? meta[id].nameDa : meta[id].nameEn}
              </span>
              <span className="mt-0.5 text-xs text-muted">
                {da ? meta[id].blurbDa : meta[id].blurbEn}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

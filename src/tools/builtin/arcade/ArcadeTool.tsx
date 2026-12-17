"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  BreakoutGame,
  FlappyGame,
  Merge2048Game,
  PongGame,
  SimonGame,
} from "./games-a";
import {
  Connect4Game,
  HangmanGame,
  ReactionGame,
  SokobanGame,
  WhackGame,
} from "./games-b";

export type ArcadeId =
  | "flappy"
  | "breakout"
  | "pong"
  | "merge2048"
  | "simon"
  | "whack"
  | "sokoban"
  | "connect4"
  | "hangman"
  | "reaction";

const GAMES: ArcadeId[] = [
  "flappy",
  "breakout",
  "pong",
  "merge2048",
  "simon",
  "whack",
  "sokoban",
  "connect4",
  "hangman",
  "reaction",
];

export function ArcadeTool({ initial }: { initial?: string }) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const start =
    initial && (GAMES as string[]).includes(initial)
      ? (initial as ArcadeId)
      : null;
  const [active, setActive] = useState<ArcadeId | null>(start);

  const meta: Record<
    ArcadeId,
    { nameDa: string; nameEn: string; blurbDa: string; blurbEn: string }
  > = {
    flappy: {
      nameDa: "Flap",
      nameEn: "Flap",
      blurbDa: "Flyv gennem rørene",
      blurbEn: "Fly through the pipes",
    },
    breakout: {
      nameDa: "Murbrud",
      nameEn: "Breakout",
      blurbDa: "Knus murstenene",
      blurbEn: "Smash the bricks",
    },
    pong: {
      nameDa: "Pong",
      nameEn: "Pong",
      blurbDa: "Klassisk padle-duel",
      blurbEn: "Classic paddle duel",
    },
    merge2048: {
      nameDa: "2048",
      nameEn: "2048",
      blurbDa: "Sammenføj til 2048",
      blurbEn: "Merge up to 2048",
    },
    simon: {
      nameDa: "Simon",
      nameEn: "Simon",
      blurbDa: "Husk farvesekvensen",
      blurbEn: "Remember the sequence",
    },
    whack: {
      nameDa: "Bank muldvarpen",
      nameEn: "Whack-a-mole",
      blurbDa: "Hurtige tryk i 30 sek.",
      blurbEn: "Quick taps for 30 sec.",
    },
    sokoban: {
      nameDa: "Sokoban",
      nameEn: "Sokoban",
      blurbDa: "Skub kasser på mål",
      blurbEn: "Push crates to goals",
    },
    connect4: {
      nameDa: "Fire på stribe",
      nameEn: "Connect Four",
      blurbDa: "Fire i træk vinder",
      blurbEn: "Four in a row wins",
    },
    hangman: {
      nameDa: "Galgespil",
      nameEn: "Hangman",
      blurbDa: "Gæt ordet bogstav for bogstav",
      blurbEn: "Guess the word letter by letter",
    },
    reaction: {
      nameDa: "Reaktion",
      nameEn: "Reaction",
      blurbDa: "Hvor hurtig er du?",
      blurbEn: "How fast are you?",
    },
  };

  const back = () => setActive(null);

  if (active === "flappy") return <FlappyGame onBack={back} />;
  if (active === "breakout") return <BreakoutGame onBack={back} />;
  if (active === "pong") return <PongGame onBack={back} />;
  if (active === "merge2048") return <Merge2048Game onBack={back} />;
  if (active === "simon") return <SimonGame onBack={back} />;
  if (active === "whack") return <WhackGame onBack={back} />;
  if (active === "sokoban") return <SokobanGame onBack={back} />;
  if (active === "connect4") return <Connect4Game onBack={back} />;
  if (active === "hangman") return <HangmanGame onBack={back} />;
  if (active === "reaction") return <ReactionGame onBack={back} />;

  return (
    <div className="kit-tool mx-auto max-w-lg space-y-4">
      <p className="text-sm leading-relaxed text-muted">
        {da
          ? "Ti ekstra spil: arcade, reaktion og bræt. Vælg et, spil, og kom tilbage efter flere."
          : "Ten more games: arcade, reaction, and board. Pick one, play, then come back for more."}
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {GAMES.map((id) => (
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

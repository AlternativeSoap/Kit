"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { primaryBtnClass, secondaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { isEditableKeyboardTarget } from "@/lib/keyboard";

const COLS = 16;
const ROWS = 16;
const TICK_MS = 110;
const HIGH_SCORE_KEY = "kit-snake-high";

type Point = { x: number; y: number };
type Dir = "up" | "down" | "left" | "right";
type Phase = "ready" | "running" | "paused" | "over";

const OPPOSITE: Record<Dir, Dir> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

function eq(a: Point, b: Point) {
  return a.x === b.x && a.y === b.y;
}

function randomFood(snake: Point[]): Point {
  const free: Point[] = [];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const p = { x, y };
      if (!snake.some((s) => eq(s, p))) free.push(p);
    }
  }
  if (free.length === 0) return { x: 0, y: 0 };
  return free[Math.floor(Math.random() * free.length)]!;
}

function startSnake(): Point[] {
  const midY = Math.floor(ROWS / 2);
  const midX = Math.floor(COLS / 2);
  return [
    { x: midX, y: midY },
    { x: midX - 1, y: midY },
    { x: midX - 2, y: midY },
  ];
}

function readHighScore() {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(HIGH_SCORE_KEY);
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

export function SnakeTool() {
  const { locale } = useLanguage();
  const da = locale === "da";

  const [phase, setPhase] = useState<Phase>("ready");
  const [snake, setSnake] = useState<Point[]>(() => startSnake());
  const [food, setFood] = useState<Point>(() =>
    randomFood(startSnake()),
  );
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [flash, setFlash] = useState(false);

  const dirRef = useRef<Dir>("right");
  const nextDirRef = useRef<Dir>("right");
  const phaseRef = useRef<Phase>("ready");
  const snakeRef = useRef(snake);
  const foodRef = useRef(food);
  const scoreRef = useRef(0);
  const boardRef = useRef<HTMLDivElement | null>(null);

  phaseRef.current = phase;
  snakeRef.current = snake;
  foodRef.current = food;
  scoreRef.current = score;

  useEffect(() => {
    setHighScore(readHighScore());
  }, []);

  const resetBoard = useCallback(() => {
    const body = startSnake();
    dirRef.current = "right";
    nextDirRef.current = "right";
    setSnake(body);
    setFood(randomFood(body));
    setScore(0);
    scoreRef.current = 0;
    setFlash(false);
  }, []);

  const start = useCallback(() => {
    resetBoard();
    setPhase("running");
    phaseRef.current = "running";
    boardRef.current?.focus();
  }, [resetBoard]);

  const togglePause = useCallback(() => {
    setPhase((p) => {
      if (p === "running") {
        phaseRef.current = "paused";
        return "paused";
      }
      if (p === "paused") {
        phaseRef.current = "running";
        boardRef.current?.focus();
        return "running";
      }
      return p;
    });
  }, []);

  const setDirection = useCallback(
    (dir: Dir) => {
      if (phaseRef.current === "ready" || phaseRef.current === "over") {
        start();
        nextDirRef.current = dir;
        dirRef.current = dir;
        return;
      }
      if (phaseRef.current !== "running" && phaseRef.current !== "paused") return;
      if (dir === OPPOSITE[dirRef.current]) return;
      nextDirRef.current = dir;
    },
    [start],
  );

  useEffect(() => {
    if (phase !== "running") return;

    const id = window.setInterval(() => {
      const dir = nextDirRef.current;
      dirRef.current = dir;
      const body = snakeRef.current;
      const head = body[0]!;
      const next: Point = {
        x: head.x + (dir === "left" ? -1 : dir === "right" ? 1 : 0),
        y: head.y + (dir === "up" ? -1 : dir === "down" ? 1 : 0),
      };

      const hitWall =
        next.x < 0 || next.x >= COLS || next.y < 0 || next.y >= ROWS;
      const hitSelf = body.some((s) => eq(s, next));
      if (hitWall || hitSelf) {
        phaseRef.current = "over";
        setPhase("over");
        setFlash(true);
        const finalScore = scoreRef.current;
        setHighScore((prev) => {
          if (finalScore <= prev) return prev;
          window.localStorage.setItem(HIGH_SCORE_KEY, String(finalScore));
          return finalScore;
        });
        return;
      }

      const ate = eq(next, foodRef.current);
      const grown = [next, ...body];
      if (!ate) grown.pop();
      setSnake(grown);
      snakeRef.current = grown;

      if (ate) {
        const nextScore = scoreRef.current + 1;
        scoreRef.current = nextScore;
        setScore(nextScore);
        const morsel = randomFood(grown);
        foodRef.current = morsel;
        setFood(morsel);
      }
    }, TICK_MS);

    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditableKeyboardTarget(e.target)) return;
      const key = e.key.toLowerCase();
      const map: Record<string, Dir> = {
        arrowup: "up",
        w: "up",
        arrowdown: "down",
        s: "down",
        arrowleft: "left",
        a: "left",
        arrowright: "right",
        d: "right",
      };
      const dir = map[key];
      if (dir) {
        e.preventDefault();
        if (phaseRef.current === "ready" || phaseRef.current === "over") {
          start();
          nextDirRef.current = dir;
          dirRef.current = dir;
          return;
        }
        setDirection(dir);
        return;
      }
      if (key === " " || key === "spacebar") {
        e.preventDefault();
        if (phaseRef.current === "ready" || phaseRef.current === "over") start();
        else togglePause();
      }
      if (key === "enter" && (phaseRef.current === "ready" || phaseRef.current === "over")) {
        e.preventDefault();
        start();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDirection, start, togglePause]);

  const cells = Array.from({ length: COLS * ROWS }, (_, i) => {
    const x = i % COLS;
    const y = Math.floor(i / COLS);
    const isHead = eq(snake[0]!, { x, y });
    const isBody = snake.some((s, idx) => idx > 0 && eq(s, { x, y }));
    const isFood = eq(food, { x, y });
    return { x, y, isHead, isBody, isFood };
  });

  const status =
    phase === "ready"
      ? da
        ? "Tryk Start eller en piletast."
        : "Press Start or an arrow key."
      : phase === "paused"
        ? da
          ? "Pauset. Tryk mellemrum for at fortsætte."
          : "Paused. Press Space to continue."
        : phase === "over"
          ? da
            ? "Game over. Tryk Start for et nyt spil."
            : "Game over. Press Start for a new game."
          : da
            ? "Spiller. Piletaster eller WASD."
            : "Playing. Arrow keys or WASD.";

  return (
    <div className="kit-tool mx-auto max-w-md space-y-4">
      <p className="text-sm leading-relaxed text-muted">
        {da
          ? "Klassisk Snake. Spis prikkerne, undgå vægge og dig selv. Virker med tastatur og knapperne under brættet."
          : "Classic Snake. Eat the dots, avoid walls and yourself. Works with the keyboard and the buttons under the board."}
      </p>

      <div className="flex items-center justify-between gap-3 text-sm">
        <div className="space-y-0.5">
          <p className="font-medium text-foreground">
            {da ? "Point" : "Score"}: {score}
          </p>
          <p className="text-muted">
            {da ? "Rekord" : "Best"}: {highScore}
          </p>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          {phase === "running" || phase === "paused" ? (
            <button type="button" className={secondaryBtnClass} onClick={togglePause}>
              {phase === "paused"
                ? da
                  ? "Fortsæt"
                  : "Resume"
                : da
                  ? "Pause"
                  : "Pause"}
            </button>
          ) : null}
          <button type="button" className={primaryBtnClass} onClick={start}>
            {phase === "running" || phase === "paused"
              ? da
                ? "Nyt spil"
                : "New game"
              : da
                ? "Start"
                : "Start"}
          </button>
        </div>
      </div>

      <div
        ref={boardRef}
        tabIndex={0}
        role="application"
        aria-label={da ? "Snake-bræt" : "Snake board"}
        className={`relative aspect-square w-full touch-none select-none overflow-hidden rounded-[12px] border border-border bg-overlay outline-none focus-visible:shadow-[0_0_0_3px_var(--accent-soft)] ${
          flash ? "animate-pulse" : ""
        }`}
      >
        <div
          className="grid h-full w-full gap-[2px] p-[2px]"
          style={{
            gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
          }}
        >
          {cells.map((cell) => {
            let className = "rounded-[3px] bg-surface/40";
            if (cell.isFood) className = "rounded-full bg-accent";
            else if (cell.isHead)
              className = "rounded-[4px] bg-foreground";
            else if (cell.isBody) className = "rounded-[3px] bg-foreground/70";
            return (
              <div
                key={`${cell.x}-${cell.y}`}
                className={className}
                aria-hidden
              />
            );
          })}
        </div>

        {phase === "paused" || phase === "over" || phase === "ready" ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/55 px-4 text-center backdrop-blur-[1px]">
            <p className="text-sm font-medium text-foreground">{status}</p>
          </div>
        ) : null}
      </div>

      <p className="text-xs text-muted sm:hidden">{status}</p>

      <div className="mx-auto grid w-40 grid-cols-3 gap-2 sm:hidden">
        <span />
        <PadButton label={da ? "Op" : "Up"} onPress={() => setDirection("up")} />
        <span />
        <PadButton
          label={da ? "Venstre" : "Left"}
          onPress={() => setDirection("left")}
        />
        <PadButton
          label={da ? "Ned" : "Down"}
          onPress={() => setDirection("down")}
        />
        <PadButton
          label={da ? "Højre" : "Right"}
          onPress={() => setDirection("right")}
        />
      </div>
    </div>
  );
}

function PadButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <button
      type="button"
      className={`${secondaryBtnClass} px-0 py-3 text-xs`}
      aria-label={label}
      onClick={onPress}
      onPointerDown={(e) => {
        e.preventDefault();
        onPress();
      }}
    >
      {label === "Up" || label === "Op"
        ? "▲"
        : label === "Down" || label === "Ned"
          ? "▼"
          : label === "Left" || label === "Venstre"
            ? "◀"
            : "▶"}
    </button>
  );
}

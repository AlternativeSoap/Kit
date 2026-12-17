"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DPad } from "@/components/games/DPad";
import { secondaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useSwipe } from "@/hooks/useSwipe";
import { isEditableKeyboardTarget } from "@/lib/keyboard";
import { GameShell, cellBtn, type GameBack } from "./shared";

/** 6. Whack-a-mole */
export function WhackGame({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const [active, setActive] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [running, setRunning] = useState(false);
  const [over, setOver] = useState(false);
  const timer = useRef<number | null>(null);
  const mole = useRef<number | null>(null);

  const clear = () => {
    if (timer.current != null) window.clearInterval(timer.current);
    if (mole.current != null) window.clearInterval(mole.current);
    timer.current = null;
    mole.current = null;
  };

  const start = () => {
    clear();
    setScore(0);
    setTime(30);
    setOver(false);
    setRunning(true);
    setActive(Math.floor(Math.random() * 9));
    timer.current = window.setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          clear();
          setRunning(false);
          setOver(true);
          setActive(null);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    mole.current = window.setInterval(() => {
      setActive(Math.floor(Math.random() * 9));
    }, 700);
  };

  useEffect(() => () => clear(), []);

  function hit(i: number) {
    if (!running || i !== active) return;
    setScore((s) => s + 1);
    setActive(Math.floor(Math.random() * 9));
  }

  return (
    <GameShell
      title={da ? "Bank muldvarpen" : "Whack-a-mole"}
      hint={
        da
          ? "Tryk på den fremhævede celle. Du har 30 sekunder."
          : "Tap the highlighted cell. You have 30 seconds."
      }
      banner={
        over
          ? da
            ? `Tid ud. Score ${score}.`
            : `Time up. Score ${score}.`
          : null
      }
      onNew={start}
      onBack={onBack}
      newLabel={da ? "Start" : "Start"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Score" : "Score"}: {score} · {da ? "Tid" : "Time"}: {time}s
        </p>
      }
    >
      <div className="mx-auto grid max-w-xs grid-cols-3 gap-2">
        {Array.from({ length: 9 }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => hit(i)}
            className={cellBtn(active === i, "aspect-square min-h-16 text-lg")}
          >
            {active === i ? "●" : ""}
          </button>
        ))}
      </div>
    </GameShell>
  );
}

/** 7. Sokoban */
const SOKO_LEVELS = [
  // #:wall @:player $box .goal
  [
    "######",
    "#.@  #",
    "# $  #",
    "#  . #",
    "#    #",
    "######",
  ],
  [
    "#######",
    "#.   .#",
    "# $$  #",
    "#  @  #",
    "#     #",
    "#######",
  ],
  [
    "########",
    "#.  $  #",
    "# $$  .#",
    "#  @$  #",
    "#.     #",
    "########",
  ],
];

type SokoCell = "#" | " " | "." | "$" | "*" | "@" | "+";

function parseSoko(rows: string[]) {
  const grid: SokoCell[][] = rows.map((r) => r.split("") as SokoCell[]);
  let px = 0;
  let py = 0;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y]!.length; x++) {
      const c = grid[y]![x]!;
      if (c === "@" || c === "+") {
        px = x;
        py = y;
      }
    }
  }
  return { grid, px, py };
}

export function SokobanGame({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const [level, setLevel] = useState(0);
  const initial = parseSoko(SOKO_LEVELS[0]!);
  const [grid, setGrid] = useState(initial.grid);
  const [px, setPx] = useState(initial.px);
  const [py, setPy] = useState(initial.py);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const won = grid.every((row) =>
    row.every((c) => c !== "$"),
  );

  function load(i: number) {
    const idx = ((i % SOKO_LEVELS.length) + SOKO_LEVELS.length) % SOKO_LEVELS.length;
    const parsed = parseSoko(SOKO_LEVELS[idx]!);
    setLevel(idx);
    setGrid(parsed.grid);
    setPx(parsed.px);
    setPy(parsed.py);
  }

  function reset() {
    load(level);
  }

  function move(dx: number, dy: number) {
    if (won) return;
    const nx = px + dx;
    const ny = py + dy;
    const dest = grid[ny]?.[nx];
    if (!dest || dest === "#") return;

    const g = grid.map((r) => [...r]);
    const isBox = dest === "$" || dest === "*";
    if (isBox) {
      const bx = nx + dx;
      const by = ny + dy;
      const beyond = g[by]?.[bx];
      if (!beyond || beyond === "#" || beyond === "$" || beyond === "*") {
        return;
      }
      g[by]![bx] = beyond === "." ? "*" : "$";
      g[ny]![nx] = dest === "*" ? "." : " ";
    }

    const cur = g[py]![px]!;
    g[py]![px] = cur === "+" ? "." : " ";
    const now = g[ny]![nx]!;
    g[ny]![nx] = now === "." ? "+" : "@";
    setGrid(g);
    setPx(nx);
    setPy(ny);
  }

  const moveRef = useRef(move);
  moveRef.current = move;

  useSwipe(
    boardRef,
    useCallback((dir) => {
      const map = {
        up: [0, -1],
        down: [0, 1],
        left: [-1, 0],
        right: [1, 0],
      } as const;
      const [dx, dy] = map[dir];
      moveRef.current(dx, dy);
    }, []),
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditableKeyboardTarget(e.target)) return;
      const key = e.key.toLowerCase();
      if (key === "arrowup" || key === "w") {
        e.preventDefault();
        move(0, -1);
      } else if (key === "arrowdown" || key === "s") {
        e.preventDefault();
        move(0, 1);
      } else if (key === "arrowleft" || key === "a") {
        e.preventDefault();
        move(-1, 0);
      } else if (key === "arrowright" || key === "d") {
        e.preventDefault();
        move(1, 0);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <GameShell
      title="Sokoban"
      hint={
        da
          ? "Skub kasserne hen på målene. Pile eller WASD. Du kan ikke trække kasser."
          : "Push crates onto the goals. Arrows or WASD. You cannot pull crates."
      }
      banner={
        won
          ? da
            ? `Niveau ${level + 1} klar.`
            : `Level ${level + 1} clear.`
          : null
      }
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nulstil" : "Reset"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={secondaryBtnClass}
            onClick={() => load(level - 1)}
          >
            {da ? "Forrige" : "Prev"}
          </button>
          <button
            type="button"
            className={secondaryBtnClass}
            onClick={() => load(level + 1)}
          >
            {da ? "Næste niveau" : "Next level"}
          </button>
          <span className="self-center text-xs text-muted">
            {da ? "Niveau" : "Level"} {level + 1}/{SOKO_LEVELS.length}
          </span>
        </div>
      }
    >
      <div
        ref={boardRef}
        className="mx-auto inline-grid touch-none gap-0.5 rounded-[10px] border border-border p-1.5"
      >
        {grid.map((row, y) => (
          <div key={y} className="flex gap-0.5">
            {row.map((c, x) => {
              let label = "";
              let cls = "bg-overlay";
              if (c === "#") cls = "bg-foreground/80";
              if (c === ".") cls = "bg-accent-soft";
              if (c === "$" || c === "*") {
                cls = c === "*" ? "bg-accent" : "bg-accent/70";
                label = "■";
              }
              if (c === "@" || c === "+") {
                cls = "bg-foreground";
                label = "";
              }
              return (
                <div
                  key={`${x}-${y}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-[4px] text-xs text-on-accent sm:h-8 sm:w-8 ${cls}`}
                >
                  {label}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <DPad
        className="sm:hidden"
        onDir={(dir) => {
          const map = {
            up: [0, -1],
            down: [0, 1],
            left: [-1, 0],
            right: [1, 0],
          } as const;
          const [dx, dy] = map[dir];
          move(dx, dy);
        }}
      />
    </GameShell>
  );
}

/** 8. Connect Four */
export function Connect4Game({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const cols = 7;
  const rows = 6;

  function empty(): number[] {
    return Array(cols * rows).fill(0);
  }

  const [board, setBoard] = useState(empty);
  const [turn, setTurn] = useState<1 | 2>(1);
  const [winner, setWinner] = useState<0 | 1 | 2>(0);

  function idx(c: number, r: number) {
    return r * cols + c;
  }

  function checkWin(b: number[], player: number) {
    const dirs = [
      [1, 0],
      [0, 1],
      [1, 1],
      [1, -1],
    ];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (b[idx(c, r)] !== player) continue;
        for (const [dx, dy] of dirs) {
          let n = 1;
          for (let k = 1; k < 4; k++) {
            const nc = c + dx * k;
            const nr = r + dy * k;
            if (nc < 0 || nr < 0 || nc >= cols || nr >= rows) break;
            if (b[idx(nc, nr)] !== player) break;
            n++;
          }
          if (n >= 4) return true;
        }
      }
    }
    return false;
  }

  function drop(col: number) {
    if (winner) return;
    setBoard((prev) => {
      let row = -1;
      for (let r = rows - 1; r >= 0; r--) {
        if (prev[idx(col, r)] === 0) {
          row = r;
          break;
        }
      }
      if (row < 0) return prev;
      const next = [...prev];
      next[idx(col, row)] = turn;
      if (checkWin(next, turn)) setWinner(turn);
      else setTurn((t) => (t === 1 ? 2 : 1));
      return next;
    });
  }

  function reset() {
    setBoard(empty());
    setTurn(1);
    setWinner(0);
  }

  return (
    <GameShell
      title={da ? "Fire på stribe" : "Connect Four"}
      hint={
        da
          ? "Skift dig. Få fire på stribe vandret, lodret eller diagonalt."
          : "Take turns. Get four in a row horizontally, vertically, or diagonally."
      }
      banner={
        winner
          ? da
            ? `Spiller ${winner} vandt.`
            : `Player ${winner} wins.`
          : null
      }
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nyt spil" : "New game"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        !winner ? (
          <p className="text-xs text-muted">
            {da ? "Tur" : "Turn"}: {da ? "Spiller" : "Player"} {turn}
          </p>
        ) : null
      }
    >
      <div className="mx-auto grid max-w-sm grid-cols-7 gap-1">
        {Array.from({ length: cols }, (_, c) => (
          <button
            key={`drop-${c}`}
            type="button"
            className={`${secondaryBtnClass} min-h-11 px-0 text-xs sm:min-h-0`}
            disabled={Boolean(winner)}
            onClick={() => drop(c)}
          >
            ▼
          </button>
        ))}
        {Array.from({ length: rows }, (_, r) =>
          Array.from({ length: cols }, (_, c) => {
            const v = board[idx(c, r)]!;
            return (
              <div
                key={`${c}-${r}`}
                className={`aspect-square rounded-full border border-border ${
                  v === 1
                    ? "bg-accent"
                    : v === 2
                      ? "bg-foreground"
                      : "bg-surface"
                }`}
              />
            );
          }),
        )}
      </div>
    </GameShell>
  );
}

/** 9. Hangman */
const WORDS_DA = ["KIT", "SPIL", "KODE", "LOGIK", "BROWSER", "PUSLE", "ARCADE"];
const WORDS_EN = ["KIT", "GAME", "CODE", "LOGIC", "BROWSER", "PUZZLE", "ARCADE"];

export function HangmanGame({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";

  function pick() {
    const list = da ? WORDS_DA : WORDS_EN;
    return list[Math.floor(Math.random() * list.length)]!;
  }

  const [word, setWord] = useState(pick);
  const [guessed, setGuessed] = useState<string[]>([]);
  const maxWrong = 6;
  const wrong = guessed.filter((g) => !word.includes(g)).length;
  const won = word.split("").every((ch) => guessed.includes(ch));
  const lost = !won && wrong >= maxWrong;
  const alphabet = (da ? "ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ").split(
    "",
  );

  function reset() {
    setWord(pick());
    setGuessed([]);
  }

  useEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [da]);

  function guess(letter: string) {
    if (won || lost || guessed.includes(letter)) return;
    setGuessed((g) => [...g, letter]);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditableKeyboardTarget(e.target)) return;
      const ch = e.key.toUpperCase();
      if (alphabet.includes(ch)) {
        e.preventDefault();
        guess(ch);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <GameShell
      title={da ? "Galgespil" : "Hangman"}
      hint={
        da
          ? "Gæt ordet ét bogstav ad gangen. Seks forkerte gæt, så er det slut."
          : "Guess the word one letter at a time. Six wrong guesses and it is over."
      }
      banner={
        won
          ? da
            ? `Rigtigt: ${word}.`
            : `Correct: ${word}.`
          : lost
            ? da
              ? `Ordet var ${word}.`
              : `The word was ${word}.`
            : null
      }
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nyt ord" : "New word"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Forkerte" : "Wrong"}: {wrong}/{maxWrong}
        </p>
      }
    >
      <p className="text-center text-2xl font-semibold tracking-[0.35em] text-foreground">
        {word
          .split("")
          .map((ch) => (guessed.includes(ch) || lost ? ch : "_"))
          .join(" ")}
      </p>
      <div className="flex flex-wrap justify-center gap-1.5">
        {alphabet.map((ch) => {
          const used = guessed.includes(ch);
          const bad = used && !word.includes(ch);
          return (
            <button
              key={ch}
              type="button"
              disabled={used || won || lost}
              onClick={() => guess(ch)}
              className={`${secondaryBtnClass} min-w-9 px-2 ${
                bad ? "opacity-40 line-through" : ""
              }`}
            >
              {ch}
            </button>
          );
        })}
      </div>
    </GameShell>
  );
}

/** 10. Reaction timer */
export function ReactionGame({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const [phase, setPhase] = useState<"idle" | "wait" | "go" | "result" | "early">(
    "idle",
  );
  const [ms, setMs] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const arm = useRef<number | null>(null);
  const startAt = useRef(0);

  useEffect(() => {
    try {
      const n = Number(window.localStorage.getItem("kit-reaction-best"));
      if (Number.isFinite(n) && n > 0) setBest(n);
    } catch {
      /* ignore */
    }
    return () => {
      if (arm.current != null) window.clearTimeout(arm.current);
    };
  }, []);

  const begin = useCallback(() => {
    if (arm.current != null) window.clearTimeout(arm.current);
    setPhase("wait");
    setMs(null);
    const delay = 1200 + Math.random() * 2800;
    arm.current = window.setTimeout(() => {
      startAt.current = performance.now();
      setPhase("go");
    }, delay);
  }, []);

  function tap() {
    if (phase === "idle" || phase === "result" || phase === "early") {
      begin();
      return;
    }
    if (phase === "wait") {
      if (arm.current != null) window.clearTimeout(arm.current);
      setPhase("early");
      return;
    }
    if (phase === "go") {
      const t = Math.round(performance.now() - startAt.current);
      setMs(t);
      setPhase("result");
      setBest((b) => {
        const next = b == null ? t : Math.min(b, t);
        try {
          window.localStorage.setItem("kit-reaction-best", String(next));
        } catch {
          /* ignore */
        }
        return next;
      });
    }
  }

  const label =
    phase === "wait"
      ? da
        ? "Vent…"
        : "Wait…"
      : phase === "go"
        ? da
          ? "Nu!"
          : "Go!"
        : phase === "early"
          ? da
            ? "For tidligt"
            : "Too soon"
          : phase === "result"
            ? `${ms} ms`
            : da
              ? "Tryk for at starte"
              : "Tap to start";

  return (
    <GameShell
      title={da ? "Reaktion" : "Reaction"}
      hint={
        da
          ? "Vent til feltet skifter, og tryk så hurtigt du kan. For tidligt tæller ikke."
          : "Wait for the field to change, then tap as fast as you can. Early taps do not count."
      }
      banner={
        phase === "result" && ms != null
          ? da
            ? `Din tid: ${ms} ms.`
            : `Your time: ${ms} ms.`
          : phase === "early"
            ? da
              ? "Du trykkede før signalet."
              : "You tapped before the signal."
            : null
      }
      onNew={begin}
      onBack={onBack}
      newLabel={da ? "Prøv igen" : "Try again"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Rekord" : "Best"}: {best != null ? `${best} ms` : "—"}
        </p>
      }
    >
      <button
        type="button"
        onClick={tap}
        className={`flex h-48 w-full items-center justify-center rounded-[16px] border text-xl font-semibold transition-colors sm:h-52 ${
          phase === "go"
            ? "border-accent bg-accent text-on-accent"
            : phase === "wait"
              ? "border-border bg-overlay text-muted"
              : "border-border bg-surface text-foreground"
        }`}
      >
        {label}
      </button>
    </GameShell>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DPad } from "@/components/games/DPad";
import {
  KitInput,
  primaryBtnClass,
  secondaryBtnClass,
} from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useSwipe } from "@/hooks/useSwipe";
import { isEditableKeyboardTarget } from "@/lib/keyboard";
import { PuzzleShell, cellBtn, shuffle } from "./shared";
import type { PuzzleBack } from "./games-a";

/** 6. Mini minesweeper */
export function MinesPuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const w = 6;
  const h = 6;
  const mineCount = 6;

  type Cell = { mine: boolean; open: boolean; flag: boolean; n: number };

  const build = useCallback(() => {
    const cells: Cell[] = Array.from({ length: w * h }, () => ({
      mine: false,
      open: false,
      flag: false,
      n: 0,
    }));
    const idx = shuffle(Array.from({ length: w * h }, (_, i) => i)).slice(
      0,
      mineCount,
    );
    for (const i of idx) cells[i]!.mine = true;
    for (let i = 0; i < cells.length; i++) {
      if (cells[i]!.mine) continue;
      const r = Math.floor(i / w);
      const c = i % w;
      let n = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const rr = r + dr;
          const cc = c + dc;
          if (rr < 0 || rr >= h || cc < 0 || cc >= w) continue;
          if (cells[rr * w + cc]!.mine) n++;
        }
      }
      cells[i]!.n = n;
    }
    return cells;
  }, []);

  const [cells, setCells] = useState(build);
  const [dead, setDead] = useState(false);
  const [flagMode, setFlagMode] = useState(false);
  const won =
    !dead &&
    cells.every((c) => (c.mine ? !c.open : c.open));

  function reset() {
    setCells(build());
    setDead(false);
    setFlagMode(false);
  }

  function openAt(start: number) {
    if (dead || won) return;
    setCells((prev) => {
      const next = prev.map((c) => ({ ...c }));
      if (next[start]!.flag || next[start]!.open) return prev;
      if (next[start]!.mine) {
        for (const c of next) if (c.mine) c.open = true;
        setDead(true);
        return next;
      }
      const stack = [start];
      while (stack.length) {
        const i = stack.pop()!;
        const cell = next[i]!;
        if (cell.open || cell.flag || cell.mine) continue;
        cell.open = true;
        if (cell.n !== 0) continue;
        const r = Math.floor(i / w);
        const c = i % w;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (!dr && !dc) continue;
            const rr = r + dr;
            const cc = c + dc;
            if (rr < 0 || rr >= h || cc < 0 || cc >= w) continue;
            stack.push(rr * w + cc);
          }
        }
      }
      return next;
    });
  }

  function flagAt(i: number) {
    if (dead || won) return;
    setCells((prev) =>
      prev.map((c, idx) =>
        idx === i && !c.open ? { ...c, flag: !c.flag } : c,
      ),
    );
  }

  return (
    <PuzzleShell
      title={da ? "Minerydning" : "Minesweeper"}
      hint={
        da
          ? "Åbn felter uden miner. Højreklik eller langt tryk for flag. Tal viser nabominer."
          : "Open safe cells. Right-click or long-press to flag. Numbers show nearby mines."
      }
      won={won}
      wonText={da ? "Alle sikre felter er åbne." : "All safe cells are open."}
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nyt bræt" : "New board"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        dead ? (
          <p className="text-sm text-muted">
            {da ? "Mine ramt. Start et nyt bræt." : "Hit a mine. Start a new board."}
          </p>
        ) : null
      }
    >
      <div
        className="mx-auto grid max-w-xs gap-1"
        style={{ gridTemplateColumns: `repeat(${w}, minmax(0, 1fr))` }}
      >
        {cells.map((c, i) => (
          <button
            key={i}
            type="button"
            onClick={() => (flagMode ? flagAt(i) : openAt(i))}
            onContextMenu={(e) => {
              e.preventDefault();
              flagAt(i);
            }}
            className={cellBtn(
              c.open,
              `aspect-square text-xs ${c.open && c.mine ? "bg-accent text-on-accent" : ""}`,
            )}
          >
            {c.flag && !c.open
              ? "⚑"
              : c.open
                ? c.mine
                  ? "●"
                  : c.n || ""
                : ""}
          </button>
        ))}
      </div>
      <button
        type="button"
        className={flagMode ? primaryBtnClass : secondaryBtnClass}
        onClick={() => setFlagMode((v) => !v)}
      >
        {flagMode
          ? da
            ? "Flagtilstand er tændt"
            : "Flag mode on"
          : da
            ? "Sæt flag"
            : "Place flags"}
      </button>
    </PuzzleShell>
  );
}

/** 7. Word scramble */
const WORDS_DA = [
  "KIT",
  "PUSLE",
  "KODE",
  "TAL",
  "LYS",
  "BORD",
  "SPIL",
  "KORT",
  "LOGIK",
  "HJERNE",
];
const WORDS_EN = [
  "PUZZLE",
  "LOGIC",
  "CLICK",
  "BOARD",
  "SOLVE",
  "BRAIN",
  "MATCH",
  "CODE",
  "LIGHT",
  "MAZE",
];

export function ScramblePuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";

  function pick() {
    const list = da ? WORDS_DA : WORDS_EN;
    const word = list[Math.floor(Math.random() * list.length)]!;
    let scrambled = shuffle(word.split("")).join("");
    while (scrambled === word && word.length > 1) {
      scrambled = shuffle(word.split("")).join("");
    }
    return { word, scrambled };
  }

  const [round, setRound] = useState(pick);
  const [input, setInput] = useState("");
  const [won, setWon] = useState(false);
  const [wrong, setWrong] = useState(false);

  useEffect(() => {
    setRound(pick());
    setInput("");
    setWon(false);
    setWrong(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [da]);

  function reset() {
    setRound(pick());
    setInput("");
    setWon(false);
    setWrong(false);
  }

  function check() {
    const ok = input.trim().toUpperCase() === round.word;
    setWon(ok);
    setWrong(!ok);
  }

  return (
    <PuzzleShell
      title={da ? "Bogstavrod" : "Word scramble"}
      hint={
        da
          ? "Sæt bogstaverne i den rigtige rækkefølge."
          : "Put the letters back in the right order."
      }
      won={won}
      wonText={da ? `Ordet var ${round.word}.` : `The word was ${round.word}.`}
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nyt ord" : "New word"}
      backLabel={da ? "Tilbage" : "Back"}
    >
      <p className="text-center text-2xl font-semibold tracking-[0.35em] text-foreground">
        {round.scrambled}
      </p>
      <div className="mx-auto flex max-w-sm flex-col gap-2 sm:flex-row">
        <KitInput
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setWrong(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") check();
          }}
          placeholder={da ? "Dit gæt" : "Your guess"}
          disabled={won}
          autoCapitalize="characters"
        />
        <button
          type="button"
          className={primaryBtnClass}
          onClick={check}
          disabled={won}
        >
          {da ? "Tjek" : "Check"}
        </button>
      </div>
      {wrong ? (
        <p className="text-center text-sm text-muted">
          {da ? "Ikke helt. Prøv igen." : "Not quite. Try again."}
        </p>
      ) : null}
    </PuzzleShell>
  );
}

/** 8. Number sequence */
const SEQUENCES: { prompt: number[]; answer: number; hintEn: string; hintDa: string }[] = [
  { prompt: [2, 4, 6, 8], answer: 10, hintEn: "Add 2", hintDa: "Læg 2 til" },
  { prompt: [1, 1, 2, 3, 5], answer: 8, hintEn: "Fibonacci", hintDa: "Fibonacci" },
  { prompt: [3, 9, 27], answer: 81, hintEn: "Multiply by 3", hintDa: "Gange med 3" },
  { prompt: [10, 7, 4], answer: 1, hintEn: "Subtract 3", hintDa: "Træk 3 fra" },
  { prompt: [1, 4, 9, 16], answer: 25, hintEn: "Squares", hintDa: "Kvadrattal" },
  { prompt: [2, 3, 5, 8, 12], answer: 17, hintEn: "Add 1,2,3,4…", hintDa: "Læg 1,2,3,4… til" },
  { prompt: [100, 50, 25], answer: 12.5, hintEn: "Halve each time", hintDa: "Halvér hver gang" },
  { prompt: [1, 2, 4, 8], answer: 16, hintEn: "Double", hintDa: "Fordobl" },
];

export function SequencePuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";

  function pick() {
    return SEQUENCES[Math.floor(Math.random() * SEQUENCES.length)]!;
  }

  const [item, setItem] = useState(pick);
  const [input, setInput] = useState("");
  const [won, setWon] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [wrong, setWrong] = useState(false);

  function reset() {
    setItem(pick());
    setInput("");
    setWon(false);
    setShowHint(false);
    setWrong(false);
  }

  function check() {
    const n = Number(input.replace(",", "."));
    const ok = Number.isFinite(n) && Math.abs(n - item.answer) < 1e-9;
    setWon(ok);
    setWrong(!ok);
  }

  return (
    <PuzzleShell
      title={da ? "Talfølge" : "Number sequence"}
      hint={
        da
          ? "Find det næste tal i rækken."
          : "Find the next number in the series."
      }
      won={won}
      wonText={da ? `Rigtigt. Næste tal er ${item.answer}.` : `Correct. Next is ${item.answer}.`}
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Ny følge" : "New sequence"}
      backLabel={da ? "Tilbage" : "Back"}
    >
      <p className="text-center text-xl font-semibold tabular-nums text-foreground">
        {item.prompt.join(", ")}, ?
      </p>
      <div className="mx-auto flex max-w-sm flex-col gap-2 sm:flex-row">
        <KitInput
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setWrong(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") check();
          }}
          inputMode="decimal"
          placeholder={da ? "Næste tal" : "Next number"}
          disabled={won}
        />
        <button type="button" className={primaryBtnClass} onClick={check} disabled={won}>
          {da ? "Tjek" : "Check"}
        </button>
      </div>
      <button
        type="button"
        className={secondaryBtnClass}
        onClick={() => setShowHint(true)}
      >
        {da ? "Vis hint" : "Show hint"}
      </button>
      {showHint ? (
        <p className="text-center text-sm text-muted">
          {da ? item.hintDa : item.hintEn}
        </p>
      ) : null}
      {wrong ? (
        <p className="text-center text-sm text-muted">
          {da ? "Ikke rigtigt endnu." : "Not right yet."}
        </p>
      ) : null}
    </PuzzleShell>
  );
}

/** 9. Tower of Hanoi */
export function HanoiPuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const disks = 4;

  function startTowers(): number[][] {
    return [Array.from({ length: disks }, (_, i) => disks - i), [], []];
  }

  const [towers, setTowers] = useState(startTowers);
  const [selected, setSelected] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const won = towers[2]!.length === disks;

  function reset() {
    setTowers(startTowers());
    setSelected(null);
    setMoves(0);
  }

  function tapPeg(peg: number) {
    if (won) return;
    if (selected == null) {
      if (towers[peg]!.length === 0) return;
      setSelected(peg);
      return;
    }
    if (selected === peg) {
      setSelected(null);
      return;
    }
    const from = towers[selected]!;
    const to = towers[peg]!;
    const disk = from[from.length - 1]!;
    const top = to[to.length - 1];
    if (top != null && top < disk) {
      setSelected(null);
      return;
    }
    setTowers((prev) => {
      const next = prev.map((p) => [...p]);
      next[peg]!.push(next[selected]!.pop()!);
      return next;
    });
    setMoves((m) => m + 1);
    setSelected(null);
  }

  return (
    <PuzzleShell
      title={da ? "Hanói-tårne" : "Tower of Hanoi"}
      hint={
        da
          ? "Flyt stakken til højre pæl. Kun én skive ad gangen, og aldrig en større på en mindre."
          : "Move the stack to the right peg. One disk at a time, never a larger on a smaller."
      }
      won={won}
      wonText={da ? `Løst på ${moves} træk.` : `Solved in ${moves} moves.`}
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nulstil" : "Reset"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Træk" : "Moves"}: {moves}
        </p>
      }
    >
      <div className="grid grid-cols-3 gap-2">
        {towers.map((stack, peg) => (
          <button
            key={peg}
            type="button"
            onClick={() => tapPeg(peg)}
            className={`flex h-48 flex-col-reverse items-center justify-start gap-1 rounded-[12px] border px-2 py-3 ${
              selected === peg
                ? "border-accent bg-accent-soft"
                : "border-border bg-surface"
            }`}
          >
            <div className="mb-1 h-1.5 w-10 rounded-full bg-border" />
            {stack.map((d) => (
              <div
                key={d}
                className="h-5 rounded-[6px] bg-accent"
                style={{ width: `${28 + d * 16}%` }}
              />
            ))}
          </button>
        ))}
      </div>
    </PuzzleShell>
  );
}

/** 10. Maze */
function generateMaze(w: number, h: number) {
  // cell walls: N E S W bits in wall[y][x]
  const wall = Array.from({ length: h }, () =>
    Array.from({ length: w }, () => 0b1111),
  );
  const seen = Array.from({ length: h }, () =>
    Array.from({ length: w }, () => false),
  );
  const stack: [number, number][] = [[0, 0]];
  seen[0]![0] = true;
  const dirs: [number, number, number, number][] = [
    [-1, 0, 0b1000, 0b0010], // N, opposite S
    [0, 1, 0b0100, 0b0001], // E, opposite W
    [1, 0, 0b0010, 0b1000], // S, opposite N
    [0, -1, 0b0001, 0b0100], // W, opposite E
  ];
  while (stack.length) {
    const [y, x] = stack[stack.length - 1]!;
    const options = dirs.filter(([dy, dx]) => {
      const ny = y + dy;
      const nx = x + dx;
      return ny >= 0 && ny < h && nx >= 0 && nx < w && !seen[ny]![nx];
    });
    if (!options.length) {
      stack.pop();
      continue;
    }
    const [dy, dx, bit, opp] = options[Math.floor(Math.random() * options.length)]!;
    const ny = y + dy;
    const nx = x + dx;
    wall[y]![x]! &= ~bit;
    wall[ny]![nx]! &= ~opp;
    seen[ny]![nx] = true;
    stack.push([ny, nx]);
  }
  return wall;
}

export function MazePuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const w = 8;
  const h = 8;

  const [walls, setWalls] = useState(() => generateMaze(w, h));
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const boardRef = useRef<HTMLDivElement | null>(null);
  const goal = useMemo(() => ({ x: w - 1, y: h - 1 }), []);
  const won = pos.x === goal.x && pos.y === goal.y;

  function reset() {
    setWalls(generateMaze(w, h));
    setPos({ x: 0, y: 0 });
  }

  const tryMove = useCallback(
    (dx: number, dy: number) => {
      if (won) return;
      setPos((p) => {
        const cell = walls[p.y]![p.x]!;
        if (dy === -1 && cell & 0b1000) return p;
        if (dx === 1 && cell & 0b0100) return p;
        if (dy === 1 && cell & 0b0010) return p;
        if (dx === -1 && cell & 0b0001) return p;
        const nx = p.x + dx;
        const ny = p.y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) return p;
        return { x: nx, y: ny };
      });
    },
    [walls, won],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditableKeyboardTarget(e.target)) return;
      const key = e.key.toLowerCase();
      if (key === "arrowup" || key === "w") {
        e.preventDefault();
        tryMove(0, -1);
      } else if (key === "arrowdown" || key === "s") {
        e.preventDefault();
        tryMove(0, 1);
      } else if (key === "arrowleft" || key === "a") {
        e.preventDefault();
        tryMove(-1, 0);
      } else if (key === "arrowright" || key === "d") {
        e.preventDefault();
        tryMove(1, 0);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tryMove]);

  useSwipe(
    boardRef,
    useCallback(
      (dir) => {
        const map = {
          up: [0, -1],
          down: [0, 1],
          left: [-1, 0],
          right: [1, 0],
        } as const;
        const [dx, dy] = map[dir];
        tryMove(dx, dy);
      },
      [tryMove],
    ),
  );

  return (
    <PuzzleShell
      title={da ? "Labyrint" : "Maze"}
      hint={
        da
          ? "Find vej fra start til mål. Stryg, brug knapperne, eller pile/WASD."
          : "Find the path from start to the goal. Swipe, use the pad, or arrows/WASD."
      }
      won={won}
      wonText={da ? "Du fandt udgangen." : "You reached the exit."}
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Ny labyrint" : "New maze"}
      backLabel={da ? "Tilbage" : "Back"}
    >
      <div
        ref={boardRef}
        className="kit-game-board mx-auto grid max-w-sm touch-none"
        style={{ gridTemplateColumns: `repeat(${w}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: h * w }, (_, i) => {
          const x = i % w;
          const y = Math.floor(i / w);
          const cell = walls[y]![x]!;
          const here = pos.x === x && pos.y === y;
          const end = goal.x === x && goal.y === y;
          return (
            <div
              key={i}
              className={`aspect-square ${here ? "bg-accent" : end ? "bg-accent-soft" : "bg-surface"}`}
              style={{
                borderTopWidth: cell & 0b1000 ? 2 : 0,
                borderRightWidth: cell & 0b0100 ? 2 : 0,
                borderBottomWidth: cell & 0b0010 ? 2 : 0,
                borderLeftWidth: cell & 0b0001 ? 2 : 0,
                borderColor: "var(--foreground)",
              }}
            />
          );
        })}
      </div>
      <DPad
        onDir={(dir) => {
          const map = {
            up: [0, -1],
            down: [0, 1],
            left: [-1, 0],
            right: [1, 0],
          } as const;
          const [dx, dy] = map[dir];
          tryMove(dx, dy);
        }}
      />
    </PuzzleShell>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { primaryBtnClass, secondaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PuzzleShell, cellBtn, shuffle } from "./shared";

export type PuzzleBack = { onBack: () => void };

/** 1. Sliding 8-puzzle */
export function SlidePuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const size = 3;

  const solved = useMemo(
    () => Array.from({ length: size * size }, (_, i) => i),
    [],
  );

  const isSolved = useCallback(
    (board: number[]) => board.every((v, i) => v === solved[i]),
    [solved],
  );

  const solvable = useCallback((board: number[]) => {
    let inv = 0;
    const flat = board.filter((n) => n !== 0);
    for (let i = 0; i < flat.length; i++) {
      for (let j = i + 1; j < flat.length; j++) {
        if (flat[i]! > flat[j]!) inv++;
      }
    }
    return inv % 2 === 0;
  }, []);

  const newBoard = useCallback(() => {
    let board = shuffle(solved);
    while (!solvable(board) || isSolved(board)) board = shuffle(solved);
    return board;
  }, [isSolved, solvable, solved]);

  const [board, setBoard] = useState(newBoard);
  const [moves, setMoves] = useState(0);
  const won = isSolved(board);

  function reset() {
    setBoard(newBoard());
    setMoves(0);
  }

  function tap(i: number) {
    if (won) return;
    const empty = board.indexOf(0);
    const er = Math.floor(empty / size);
    const ec = empty % size;
    const r = Math.floor(i / size);
    const c = i % size;
    if (Math.abs(er - r) + Math.abs(ec - c) !== 1) return;
    const next = [...board];
    [next[empty], next[i]] = [next[i]!, next[empty]!];
    setBoard(next);
    setMoves((m) => m + 1);
  }

  return (
    <PuzzleShell
      title={da ? "Skydepuslespil" : "Sliding puzzle"}
      hint={
        da
          ? "Flyt brikkerne, så tallene står i rækkefølge. Det tomme felt er blankt."
          : "Slide tiles so the numbers are in order. The empty space is blank."
      }
      won={won}
      wonText={
        da
          ? `Løst på ${moves} træk.`
          : `Solved in ${moves} moves.`
      }
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nyt bræt" : "New board"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Træk" : "Moves"}: {moves}
        </p>
      }
    >
      <div
        className="mx-auto grid max-w-xs gap-1.5"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
      >
        {board.map((n, i) => (
          <button
            key={`${i}-${n}`}
            type="button"
            disabled={n === 0 || won}
            onClick={() => tap(i)}
            className={cellBtn(
              false,
              `aspect-square text-lg ${n === 0 ? "border-dashed bg-overlay opacity-50" : ""}`,
            )}
            aria-label={n === 0 ? (da ? "Tom" : "Empty") : String(n)}
          >
            {n === 0 ? "" : n}
          </button>
        ))}
      </div>
    </PuzzleShell>
  );
}

/** 2. Memory match */
export function MemoryPuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const symbols = ["●", "▲", "■", "◆", "★", "✚"];

  function deal() {
    return shuffle([...symbols, ...symbols]).map((s, i) => ({
      id: i,
      s,
      open: false,
      done: false,
    }));
  }

  const [cards, setCards] = useState(deal);
  const [picked, setPicked] = useState<number[]>([]);
  const [locks, setLocks] = useState(false);
  const [moves, setMoves] = useState(0);
  const won = cards.every((c) => c.done);

  function reset() {
    setCards(deal());
    setPicked([]);
    setLocks(false);
    setMoves(0);
  }

  function flip(i: number) {
    if (locks || won) return;
    const card = cards[i];
    if (!card || card.open || card.done) return;
    const nextOpen = [...picked, i];
    setCards((prev) =>
      prev.map((c, idx) => (idx === i ? { ...c, open: true } : c)),
    );
    if (nextOpen.length < 2) {
      setPicked(nextOpen);
      return;
    }
    setMoves((m) => m + 1);
    setLocks(true);
    const [a, b] = nextOpen;
    const ca = cards[a!];
    const cb = cards[b!];
    window.setTimeout(() => {
      setCards((prev) => {
        if (ca && cb && ca.s === cb.s) {
          return prev.map((c, idx) =>
            idx === a || idx === b ? { ...c, done: true, open: true } : c,
          );
        }
        return prev.map((c, idx) =>
          idx === a || idx === b ? { ...c, open: false } : c,
        );
      });
      setPicked([]);
      setLocks(false);
    }, 450);
  }

  return (
    <PuzzleShell
      title={da ? "Memory" : "Memory"}
      hint={
        da
          ? "Find de matching par. Vend to kort ad gangen."
          : "Find matching pairs. Flip two cards at a time."
      }
      won={won}
      wonText={da ? `Alle par fundet på ${moves} forsøg.` : `All pairs found in ${moves} tries.`}
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nyt spil" : "New game"}
      backLabel={da ? "Tilbage" : "Back"}
    >
      <div className="mx-auto grid max-w-sm grid-cols-4 gap-2">
        {cards.map((c, i) => (
          <button
            key={c.id}
            type="button"
            disabled={c.done || locks}
            onClick={() => flip(i)}
            className={cellBtn(
              c.open || c.done,
              "aspect-square text-xl",
            )}
          >
            {c.open || c.done ? c.s : "?"}
          </button>
        ))}
      </div>
    </PuzzleShell>
  );
}

/** 3. Lights Out */
export function LightsPuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const n = 4;

  const toggle = useCallback((grid: boolean[], i: number) => {
    const next = [...grid];
    const flip = (idx: number) => {
      if (idx >= 0 && idx < next.length) next[idx] = !next[idx];
    };
    const r = Math.floor(i / n);
    const c = i % n;
    flip(i);
    if (r > 0) flip(i - n);
    if (r < n - 1) flip(i + n);
    if (c > 0) flip(i - 1);
    if (c < n - 1) flip(i + 1);
    return next;
  }, []);

  const randomBoard = useCallback(() => {
    let g = Array.from({ length: n * n }, () => false);
    for (let k = 0; k < 10; k++) {
      g = toggle(g, Math.floor(Math.random() * n * n));
    }
    if (g.every((x) => !x)) g = toggle(g, 0);
    return g;
  }, [toggle]);

  const [grid, setGrid] = useState(randomBoard);
  const [moves, setMoves] = useState(0);
  const won = grid.every((x) => !x);

  function press(i: number) {
    if (won) return;
    setGrid((g) => toggle(g, i));
    setMoves((m) => m + 1);
  }

  return (
    <PuzzleShell
      title={da ? "Lys ud" : "Lights Out"}
      hint={
        da
          ? "Tryk på en celle for at vende den og naboerne. Sluk alle lys."
          : "Tap a cell to flip it and its neighbors. Turn all lights off."
      }
      won={won}
      wonText={da ? `Alle lys slukket på ${moves} tryk.` : `All lights off in ${moves} taps.`}
      onNew={() => {
        setGrid(randomBoard());
        setMoves(0);
      }}
      onBack={onBack}
      newLabel={da ? "Nyt bræt" : "New board"}
      backLabel={da ? "Tilbage" : "Back"}
    >
      <div
        className="mx-auto grid max-w-xs gap-2"
        style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
      >
        {grid.map((on, i) => (
          <button
            key={i}
            type="button"
            onClick={() => press(i)}
            className={cellBtn(on, "aspect-square")}
            aria-pressed={on}
          />
        ))}
      </div>
    </PuzzleShell>
  );
}

/** 4. Code breaker (Mastermind-lite) */
export function CodePuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const colors = ["#3f5d45", "#c45c26", "#2f5d9f", "#b08900", "#7a4a8e", "#2a8f7a"];
  const len = 4;
  const maxGuesses = 8;

  function secret() {
    return Array.from({ length: len }, () =>
      Math.floor(Math.random() * colors.length),
    );
  }

  const [code, setCode] = useState(secret);
  const [guess, setGuess] = useState<number[]>([0, 1, 2, 3]);
  const [history, setHistory] = useState<
    { guess: number[]; exact: number; near: number }[]
  >([]);
  const won = history.some((h) => h.exact === len);
  const lost = !won && history.length >= maxGuesses;

  function score(g: number[], s: number[]) {
    let exact = 0;
    const gLeft: number[] = [];
    const sLeft: number[] = [];
    for (let i = 0; i < len; i++) {
      if (g[i] === s[i]) exact++;
      else {
        gLeft.push(g[i]!);
        sLeft.push(s[i]!);
      }
    }
    let near = 0;
    for (const c of gLeft) {
      const idx = sLeft.indexOf(c);
      if (idx >= 0) {
        near++;
        sLeft.splice(idx, 1);
      }
    }
    return { exact, near };
  }

  function submit() {
    if (won || lost) return;
    const result = score(guess, code);
    setHistory((h) => [...h, { guess: [...guess], ...result }]);
  }

  function reset() {
    setCode(secret());
    setGuess([0, 1, 2, 3]);
    setHistory([]);
  }

  return (
    <PuzzleShell
      title={da ? "Kodebryder" : "Code breaker"}
      hint={
        da
          ? "Gæt den hemmelige farvekode. Sort prik = rigtig farve og plads. Grå = rigtig farve, forkert plads."
          : "Guess the secret color code. Dark dot = right color and place. Gray = right color, wrong place."
      }
      won={won}
      wonText={
        da
          ? `Koden er knækket på ${history.length} forsøg.`
          : `Code cracked in ${history.length} tries.`
      }
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Ny kode" : "New code"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        lost ? (
          <p className="text-sm text-muted">
            {da ? "Ikke flere forsøg. Prøv en ny kode." : "Out of tries. Start a new code."}
          </p>
        ) : null
      }
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {guess.map((c, i) => (
            <button
              key={i}
              type="button"
              className="h-10 w-10 rounded-full border border-border"
              style={{ background: colors[c] }}
              onClick={() =>
                setGuess((g) => {
                  const next = [...g];
                  next[i] = (next[i]! + 1) % colors.length;
                  return next;
                })
              }
              aria-label={da ? `Farve ${i + 1}` : `Color ${i + 1}`}
            />
          ))}
          <button
            type="button"
            className={primaryBtnClass}
            disabled={won || lost}
            onClick={submit}
          >
            {da ? "Gæt" : "Guess"}
          </button>
        </div>
        <ul className="space-y-2">
          {history.map((h, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 rounded-[10px] border border-border bg-surface px-3 py-2"
            >
              <div className="flex gap-1.5">
                {h.guess.map((c, i) => (
                  <span
                    key={i}
                    className="h-5 w-5 rounded-full border border-border"
                    style={{ background: colors[c] }}
                  />
                ))}
              </div>
              <div className="flex gap-1">
                {Array.from({ length: h.exact }).map((_, i) => (
                  <span key={`e${i}`} className="h-2.5 w-2.5 rounded-full bg-foreground" />
                ))}
                {Array.from({ length: h.near }).map((_, i) => (
                  <span key={`n${i}`} className="h-2.5 w-2.5 rounded-full bg-muted" />
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </PuzzleShell>
  );
}

/** 5. Mini 4x4 Sudoku */
const SUDOKU_PUZZLES: { clue: (number | null)[]; solution: number[] }[] = [
  {
    // 1 2 | 3 4 / 3 4 | 1 2 / 2 1 | 4 3 / 4 3 | 2 1
    clue: [1, null, null, 4, null, 4, 1, null, null, 1, null, 3, 4, null, 2, null],
    solution: [1, 2, 3, 4, 3, 4, 1, 2, 2, 1, 4, 3, 4, 3, 2, 1],
  },
  {
    // 2 1 | 4 3 / 4 3 | 2 1 / 1 2 | 3 4 / 3 4 | 1 2
    clue: [null, 1, 4, null, 4, null, null, 1, null, 2, 3, null, 3, null, null, 2],
    solution: [2, 1, 4, 3, 4, 3, 2, 1, 1, 2, 3, 4, 3, 4, 1, 2],
  },
  {
    // 1 3 | 2 4 / 2 4 | 1 3 / 3 1 | 4 2 / 4 2 | 3 1
    clue: [1, null, null, 4, null, 4, 1, null, 3, null, null, 2, null, 2, 3, null],
    solution: [1, 3, 2, 4, 2, 4, 1, 3, 3, 1, 4, 2, 4, 2, 3, 1],
  },
];

export function SudokuPuzzle({ onBack }: PuzzleBack) {
  const { locale } = useLanguage();
  const da = locale === "da";

  function pick() {
    return SUDOKU_PUZZLES[Math.floor(Math.random() * SUDOKU_PUZZLES.length)]!;
  }

  const [puzzle, setPuzzle] = useState(pick);
  const [grid, setGrid] = useState<(number | null)[]>(() => [...puzzle.clue]);
  const [selected, setSelected] = useState(0);

  const fixed = useMemo(
    () => puzzle.clue.map((c) => c != null),
    [puzzle],
  );

  const won = grid.every((v, i) => v === puzzle.solution[i]);

  function reset() {
    const p = pick();
    setPuzzle(p);
    setGrid([...p.clue]);
    setSelected(0);
  }

  function setDigit(d: number | null) {
    if (won || fixed[selected]) return;
    setGrid((g) => {
      const next = [...g];
      next[selected] = d;
      return next;
    });
  }

  return (
    <PuzzleShell
      title={da ? "Mini-sudoku" : "Mini sudoku"}
      hint={
        da
          ? "4×4-sudoku. Hver række, kolonne og 2×2-boks skal have tallene 1-4."
          : "4×4 sudoku. Each row, column, and 2×2 box uses 1-4 once."
      }
      won={won}
      wonText={da ? "Sudoku er løst." : "Sudoku solved."}
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nyt puslespil" : "New puzzle"}
      backLabel={da ? "Tilbage" : "Back"}
    >
      <div className="mx-auto grid max-w-xs grid-cols-4 gap-1 rounded-[10px] border border-border p-1.5">
        {grid.map((v, i) => {
          const r = Math.floor(i / 4);
          const c = i % 4;
          const thickR = r === 2;
          const thickC = c === 2;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              className={cellBtn(
                selected === i,
                `aspect-square ${thickR ? "mt-1" : ""} ${thickC ? "ml-1" : ""} ${
                  fixed[i] ? "font-semibold" : ""
                } ${
                  v != null && v !== puzzle.solution[i] ? "opacity-70" : ""
                }`,
              )}
            >
              {v ?? ""}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {[1, 2, 3, 4].map((d) => (
          <button
            key={d}
            type="button"
            className={secondaryBtnClass}
            onClick={() => setDigit(d)}
          >
            {d}
          </button>
        ))}
        <button
          type="button"
          className={secondaryBtnClass}
          onClick={() => setDigit(null)}
        >
          {da ? "Slet" : "Clear"}
        </button>
      </div>
    </PuzzleShell>
  );
}

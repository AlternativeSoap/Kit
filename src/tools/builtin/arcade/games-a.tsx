"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { DPad } from "@/components/games/DPad";
import { SidePad } from "@/components/games/SidePad";
import { primaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { usePageVisible } from "@/hooks/usePageVisible";
import { useSwipe } from "@/hooks/useSwipe";
import { isEditableKeyboardTarget } from "@/lib/keyboard";
import { GameShell, readCssVar, type GameBack } from "./shared";

/** 1. Flappy */
export function FlappyGame({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const W = 360;
  const H = 480;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const birdY = useRef(H / 2);
  const vel = useRef(0);
  const pipes = useRef<{ x: number; gapY: number }[]>([]);
  const scoreRef = useRef(0);
  const alive = useRef(false);
  const raf = useRef<number | null>(null);
  const last = useRef<number | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [over, setOver] = useState(false);
  const [running, setRunning] = useState(false);
  const pageVisible = usePageVisible();

  const draw = useCallback(() => {
    const c = canvasRef.current?.getContext("2d");
    if (!c) return;
    const bg = readCssVar("--background", "#fafaf8");
    const fg = readCssVar("--foreground", "#141414");
    const accent = readCssVar("--accent", "#3f5d45");
    const border = readCssVar("--border", "#d8d8d2");
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);
    c.fillStyle = border;
    c.fillRect(0, H - 24, W, 24);
    for (const p of pipes.current) {
      c.fillStyle = accent;
      c.fillRect(p.x, 0, 44, p.gapY - 60);
      c.fillRect(p.x, p.gapY + 60, 44, H - 24 - (p.gapY + 60));
    }
    c.fillStyle = fg;
    c.beginPath();
    c.roundRect(72, birdY.current, 22, 18, 6);
    c.fill();
  }, []);

  const stop = useCallback(() => {
    if (raf.current != null) cancelAnimationFrame(raf.current);
    raf.current = null;
    last.current = null;
  }, []);

  const flap = useCallback(() => {
    if (!alive.current) return;
    vel.current = -340;
  }, []);

  const end = useCallback(() => {
    alive.current = false;
    setRunning(false);
    setOver(true);
    stop();
    setBest((b) => {
      const next = Math.max(b, scoreRef.current);
      try {
        window.localStorage.setItem("kit-flappy-best", String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    draw();
  }, [draw, stop]);

  const tick = useCallback(
    (ts: number) => {
      if (!alive.current) return;
      const prev = last.current ?? ts;
      last.current = ts;
      const dt = Math.min(0.04, (ts - prev) / 1000);
      vel.current += 1400 * dt;
      birdY.current += vel.current * dt;
      for (const p of pipes.current) p.x -= 140 * dt;
      if (pipes.current.length === 0 || pipes.current.at(-1)!.x < W - 180) {
        pipes.current.push({
          x: W + 20,
          gapY: 100 + Math.random() * (H - 200),
        });
      }
      pipes.current = pipes.current.filter((p) => {
        if (p.x + 44 < 0) {
          scoreRef.current += 1;
          setScore(scoreRef.current);
          return false;
        }
        return true;
      });
      const by = birdY.current;
      if (by < 0 || by + 18 > H - 24) {
        end();
        return;
      }
      for (const p of pipes.current) {
        if (72 + 22 > p.x && 72 < p.x + 44) {
          if (by < p.gapY - 60 || by + 18 > p.gapY + 60) {
            end();
            return;
          }
        }
      }
      draw();
      raf.current = requestAnimationFrame(tick);
    },
    [draw, end],
  );

  useEffect(() => {
    if (!pageVisible && alive.current) {
      alive.current = false;
      setRunning(false);
      stop();
    }
  }, [pageVisible, stop]);

  const start = useCallback(() => {
    stop();
    birdY.current = H / 2;
    vel.current = 0;
    pipes.current = [];
    scoreRef.current = 0;
    setScore(0);
    setOver(false);
    alive.current = true;
    setRunning(true);
    draw();
    raf.current = requestAnimationFrame(tick);
  }, [draw, stop, tick]);

  useEffect(() => {
    try {
      const n = Number(window.localStorage.getItem("kit-flappy-best"));
      if (Number.isFinite(n) && n > 0) setBest(n);
    } catch {
      /* ignore */
    }
    draw();
    return () => stop();
  }, [draw, stop]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditableKeyboardTarget(e.target)) return;
      if (e.key === " " || e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
        e.preventDefault();
        if (!alive.current) start();
        else flap();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flap, start]);

  return (
    <GameShell
      title={da ? "Flap" : "Flap"}
      hint={
        da
          ? "Hold dig i åbningerne. Mellemrum, pil op eller tryk på banen."
          : "Stay in the gaps. Space, Up arrow, or tap the track."
      }
      banner={
        over
          ? da
            ? `Game over. Score ${score}.`
            : `Game over. Score ${score}.`
          : null
      }
      onNew={start}
      onBack={onBack}
      newLabel={da ? "Nyt spil" : "New game"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Score" : "Score"}: {score} · {da ? "Rekord" : "Best"}: {best}
          {running ? "" : da ? " · Tryk for at starte" : " · Tap to start"}
        </p>
      }
    >
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="kit-game-stage mx-auto max-w-sm rounded-[12px] border border-border"
        onPointerDown={(e) => {
          e.preventDefault();
          if (!alive.current) start();
          else flap();
        }}
      />
      <button
        type="button"
        className={`${primaryBtnClass} w-full py-3 sm:hidden`}
        onPointerDown={(e) => {
          e.preventDefault();
          if (!alive.current) start();
          else flap();
        }}
      >
        {da ? "Flap" : "Flap"}
      </button>
    </GameShell>
  );
}

/** 2. Breakout */
export function BreakoutGame({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const W = 400;
  const H = 320;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const paddleX = useRef(W / 2 - 36);
  const ball = useRef({ x: W / 2, y: H - 40, vx: 140, vy: -180 });
  const bricks = useRef<{ x: number; y: number; alive: boolean }[]>([]);
  const raf = useRef<number | null>(null);
  const last = useRef<number | null>(null);
  const running = useRef(false);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const [won, setWon] = useState(false);
  const scoreRef = useRef(0);

  const buildBricks = () => {
    const rows = 4;
    const cols = 8;
    const list = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        list.push({ x: 16 + c * 46, y: 28 + r * 18, alive: true });
      }
    }
    return list;
  };

  const draw = useCallback(() => {
    const c = canvasRef.current?.getContext("2d");
    if (!c) return;
    const bg = readCssVar("--background", "#fafaf8");
    const fg = readCssVar("--foreground", "#141414");
    const accent = readCssVar("--accent", "#3f5d45");
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);
    c.fillStyle = accent;
    for (const b of bricks.current) {
      if (!b.alive) continue;
      c.beginPath();
      c.roundRect(b.x, b.y, 42, 14, 3);
      c.fill();
    }
    c.fillStyle = fg;
    c.fillRect(paddleX.current, H - 18, 72, 10);
    c.beginPath();
    c.arc(ball.current.x, ball.current.y, 6, 0, Math.PI * 2);
    c.fill();
  }, []);

  const stop = () => {
    if (raf.current != null) cancelAnimationFrame(raf.current);
    raf.current = null;
    last.current = null;
    running.current = false;
  };

  const end = (didWin: boolean) => {
    stop();
    setOver(true);
    setWon(didWin);
    draw();
  };

  const tick = useCallback(
    (ts: number) => {
      if (!running.current) return;
      const prev = last.current ?? ts;
      last.current = ts;
      const dt = Math.min(0.04, (ts - prev) / 1000);
      const b = ball.current;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.x < 6 || b.x > W - 6) b.vx *= -1;
      if (b.y < 6) b.vy *= -1;
      if (b.y > H - 6) {
        end(false);
        return;
      }
      if (
        b.y + 6 >= H - 18 &&
        b.x > paddleX.current &&
        b.x < paddleX.current + 72 &&
        b.vy > 0
      ) {
        b.vy *= -1;
        b.vx += (b.x - (paddleX.current + 36)) * 3;
      }
      for (const brick of bricks.current) {
        if (!brick.alive) continue;
        if (
          b.x > brick.x &&
          b.x < brick.x + 42 &&
          b.y > brick.y &&
          b.y < brick.y + 14
        ) {
          brick.alive = false;
          b.vy *= -1;
          scoreRef.current += 1;
          setScore(scoreRef.current);
        }
      }
      if (bricks.current.every((x) => !x.alive)) {
        end(true);
        return;
      }
      draw();
      raf.current = requestAnimationFrame(tick);
    },
    [draw],
  );

  const start = useCallback(() => {
    stop();
    bricks.current = buildBricks();
    ball.current = { x: W / 2, y: H - 40, vx: 140, vy: -180 };
    paddleX.current = W / 2 - 36;
    scoreRef.current = 0;
    setScore(0);
    setOver(false);
    setWon(false);
    running.current = true;
    draw();
    raf.current = requestAnimationFrame(tick);
  }, [draw, tick]);

  useEffect(() => {
    bricks.current = buildBricks();
    draw();
    return () => stop();
  }, [draw]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditableKeyboardTarget(e.target)) return;
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        e.preventDefault();
        paddleX.current = Math.max(0, paddleX.current - 28);
      }
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        e.preventDefault();
        paddleX.current = Math.min(W - 72, paddleX.current + 28);
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (!running.current) start();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [start]);

  return (
    <GameShell
      title={da ? "Murbrud" : "Breakout"}
      hint={
        da
          ? "Flyt padlen med pile eller A/D. Knus alle mursten."
          : "Move the paddle with arrows or A/D. Clear every brick."
      }
      banner={
        over
          ? won
            ? da
              ? `Renset! Score ${score}.`
              : `Cleared! Score ${score}.`
            : da
              ? `Bolden faldt. Score ${score}.`
              : `Ball dropped. Score ${score}.`
          : null
      }
      onNew={start}
      onBack={onBack}
      newLabel={da ? "Nyt spil" : "New game"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Score" : "Score"}: {score}
        </p>
      }
    >
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="kit-game-stage mx-auto max-w-md rounded-[12px] border border-border"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * W;
          paddleX.current = Math.max(0, Math.min(W - 72, x - 36));
        }}
        onPointerDown={() => {
          if (!running.current) start();
        }}
      />
      <SidePad
        leftLabel={da ? "Venstre" : "Left"}
        rightLabel={da ? "Højre" : "Right"}
        onLeft={() => {
          paddleX.current = Math.max(0, paddleX.current - 36);
        }}
        onRight={() => {
          paddleX.current = Math.min(W - 72, paddleX.current + 36);
        }}
      />
    </GameShell>
  );
}

/** 3. Pong */
export function PongGame({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const W = 420;
  const H = 260;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerY = useRef(H / 2 - 28);
  const aiY = useRef(H / 2 - 28);
  const ball = useRef({ x: W / 2, y: H / 2, vx: 180, vy: 90 });
  const raf = useRef<number | null>(null);
  const last = useRef<number | null>(null);
  const running = useRef(false);
  const [you, setYou] = useState(0);
  const [ai, setAi] = useState(0);
  const youRef = useRef(0);
  const aiRef = useRef(0);
  const [done, setDone] = useState(false);

  const draw = useCallback(() => {
    const c = canvasRef.current?.getContext("2d");
    if (!c) return;
    const bg = readCssVar("--background", "#fafaf8");
    const fg = readCssVar("--foreground", "#141414");
    const border = readCssVar("--border", "#d8d8d2");
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);
    c.strokeStyle = border;
    c.setLineDash([6, 8]);
    c.beginPath();
    c.moveTo(W / 2, 0);
    c.lineTo(W / 2, H);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = fg;
    c.fillRect(16, playerY.current, 8, 56);
    c.fillRect(W - 24, aiY.current, 8, 56);
    c.beginPath();
    c.arc(ball.current.x, ball.current.y, 6, 0, Math.PI * 2);
    c.fill();
  }, []);

  const stop = () => {
    if (raf.current != null) cancelAnimationFrame(raf.current);
    raf.current = null;
    running.current = false;
  };

  const resetBall = (dir: number) => {
    ball.current = {
      x: W / 2,
      y: H / 2,
      vx: 180 * dir,
      vy: (Math.random() * 2 - 1) * 120,
    };
  };

  const tick = useCallback(
    (ts: number) => {
      if (!running.current) return;
      const prev = last.current ?? ts;
      last.current = ts;
      const dt = Math.min(0.04, (ts - prev) / 1000);
      const b = ball.current;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.y < 6 || b.y > H - 6) b.vy *= -1;
      const target = b.y - 28;
      aiY.current += (target - aiY.current) * Math.min(1, 4 * dt);
      aiY.current = Math.max(0, Math.min(H - 56, aiY.current));
      if (
        b.x < 28 &&
        b.y > playerY.current &&
        b.y < playerY.current + 56 &&
        b.vx < 0
      ) {
        b.vx = Math.abs(b.vx) * 1.03;
        b.vy += (b.y - (playerY.current + 28)) * 4;
      }
      if (
        b.x > W - 28 &&
        b.y > aiY.current &&
        b.y < aiY.current + 56 &&
        b.vx > 0
      ) {
        b.vx = -Math.abs(b.vx) * 1.03;
        b.vy += (b.y - (aiY.current + 28)) * 4;
      }
      if (b.x < 0) {
        aiRef.current += 1;
        setAi(aiRef.current);
        resetBall(1);
      }
      if (b.x > W) {
        youRef.current += 1;
        setYou(youRef.current);
        resetBall(-1);
      }
      if (youRef.current >= 5 || aiRef.current >= 5) {
        stop();
        setDone(true);
        draw();
        return;
      }
      draw();
      raf.current = requestAnimationFrame(tick);
    },
    [draw],
  );

  const start = useCallback(() => {
    stop();
    youRef.current = 0;
    aiRef.current = 0;
    setYou(0);
    setAi(0);
    setDone(false);
    playerY.current = H / 2 - 28;
    aiY.current = H / 2 - 28;
    resetBall(1);
    running.current = true;
    last.current = null;
    draw();
    raf.current = requestAnimationFrame(tick);
  }, [draw, tick]);

  useEffect(() => {
    draw();
    return () => stop();
  }, [draw]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditableKeyboardTarget(e.target)) return;
      if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
        e.preventDefault();
        playerY.current = Math.max(0, playerY.current - 24);
      }
      if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
        e.preventDefault();
        playerY.current = Math.min(H - 56, playerY.current + 24);
      }
      if ((e.key === " " || e.key === "Enter") && !running.current) {
        e.preventDefault();
        start();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [start]);

  return (
    <GameShell
      title="Pong"
      hint={
        da
          ? "Først til 5. Styrt din padle med pile eller W/S. Bevæg også musen på banen."
          : "First to 5. Move your paddle with arrows or W/S. You can also drag on the board."
      }
      banner={
        done
          ? you > ai
            ? da
              ? `Du vandt ${you}-${ai}.`
              : `You won ${you}-${ai}.`
            : da
              ? `AI vandt ${ai}-${you}.`
              : `AI won ${ai}-${you}.`
          : null
      }
      onNew={start}
      onBack={onBack}
      newLabel={da ? "Nyt spil" : "New game"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Dig" : "You"} {you} · AI {ai}
        </p>
      }
    >
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="kit-game-stage mx-auto max-w-md rounded-[12px] border border-border"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const y = ((e.clientY - rect.top) / rect.height) * H;
          playerY.current = Math.max(0, Math.min(H - 56, y - 28));
        }}
        onPointerDown={() => {
          if (!running.current) start();
        }}
      />
      <SidePad
        leftLabel={da ? "Op" : "Up"}
        rightLabel={da ? "Ned" : "Down"}
        onLeft={() => {
          playerY.current = Math.max(0, playerY.current - 28);
        }}
        onRight={() => {
          playerY.current = Math.min(H - 56, playerY.current + 28);
        }}
      />
    </GameShell>
  );
}

/** 4. 2048 */
export function Merge2048Game({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";

  function empty(): number[] {
    return Array(16).fill(0);
  }

  function spawn(board: number[]) {
    const free = board
      .map((v, i) => (v === 0 ? i : -1))
      .filter((i) => i >= 0);
    if (!free.length) return board;
    const next = [...board];
    next[free[Math.floor(Math.random() * free.length)]!] =
      Math.random() < 0.9 ? 2 : 4;
    return next;
  }

  function slideLine(line: number[]) {
    const filtered = line.filter((n) => n !== 0);
    const out: number[] = [];
    let scoreGain = 0;
    for (let i = 0; i < filtered.length; i++) {
      if (filtered[i] === filtered[i + 1]) {
        const v = filtered[i]! * 2;
        out.push(v);
        scoreGain += v;
        i++;
      } else out.push(filtered[i]!);
    }
    while (out.length < 4) out.push(0);
    return { line: out, scoreGain };
  }

  function move(board: number[], dir: "L" | "R" | "U" | "D") {
    let scoreGain = 0;
    const next = empty();
    for (let i = 0; i < 4; i++) {
      let line: number[] = [];
      for (let j = 0; j < 4; j++) {
        const idx =
          dir === "L" || dir === "R"
            ? i * 4 + j
            : j * 4 + i;
        line.push(board[idx]!);
      }
      if (dir === "R" || dir === "D") line.reverse();
      const slid = slideLine(line);
      scoreGain += slid.scoreGain;
      line = slid.line;
      if (dir === "R" || dir === "D") line.reverse();
      for (let j = 0; j < 4; j++) {
        const idx =
          dir === "L" || dir === "R"
            ? i * 4 + j
            : j * 4 + i;
        next[idx] = line[j]!;
      }
    }
    const changed = next.some((v, i) => v !== board[i]);
    return { board: changed ? spawn(next) : board, scoreGain, changed };
  }

  function canMove(board: number[]) {
    if (board.some((v) => v === 0)) return true;
    for (const dir of ["L", "R", "U", "D"] as const) {
      if (move(board, dir).changed) return true;
    }
    return false;
  }

  const [board, setBoard] = useState(() => spawn(spawn(empty())));
  const [score, setScore] = useState(0);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const won = board.some((v) => v >= 2048);
  const lost = !won && !canMove(board);

  function reset() {
    setBoard(spawn(spawn(empty())));
    setScore(0);
  }

  const apply = useCallback(
    (dir: "L" | "R" | "U" | "D") => {
      if (lost) return;
      setBoard((prev) => {
        const res = move(prev, dir);
        if (res.changed) setScore((s) => s + res.scoreGain);
        return res.board;
      });
    },
    [lost],
  );

  useSwipe(
    boardRef,
    useCallback(
      (dir) => {
        const map = { left: "L", right: "R", up: "U", down: "D" } as const;
        apply(map[dir]);
      },
      [apply],
    ),
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditableKeyboardTarget(e.target)) return;
      const map: Record<string, "L" | "R" | "U" | "D"> = {
        arrowleft: "L",
        a: "L",
        arrowright: "R",
        d: "R",
        arrowup: "U",
        w: "U",
        arrowdown: "D",
        s: "D",
      };
      const dir = map[e.key.toLowerCase()];
      if (!dir) return;
      e.preventDefault();
      apply(dir);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [apply]);

  return (
    <GameShell
      title="2048"
      hint={
        da
          ? "Sammenføj ens tal. Stryg på brættet, eller brug pile/WASD. Nå 2048."
          : "Merge matching numbers. Swipe the board, or use arrows/WASD. Reach 2048."
      }
      banner={
        won
          ? da
            ? `Du nåede 2048. Score ${score}.`
            : `You reached 2048. Score ${score}.`
          : lost
            ? da
              ? `Ingen træk tilbage. Score ${score}.`
              : `No moves left. Score ${score}.`
            : null
      }
      onNew={reset}
      onBack={onBack}
      newLabel={da ? "Nyt spil" : "New game"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Score" : "Score"}: {score}
        </p>
      }
    >
      <div
        ref={boardRef}
        className="kit-game-board mx-auto grid max-w-xs touch-none grid-cols-4 gap-1.5"
      >
        {board.map((v, i) => (
          <div
            key={i}
            className={`flex aspect-square items-center justify-center rounded-[8px] border border-border text-sm font-semibold tabular-nums ${
              v ? "bg-accent-soft text-foreground" : "bg-overlay text-muted"
            }`}
          >
            {v || ""}
          </div>
        ))}
      </div>
      <DPad
        className="sm:hidden"
        onDir={(dir) => {
          const map = { left: "L", right: "R", up: "U", down: "D" } as const;
          apply(map[dir]);
        }}
      />
    </GameShell>
  );
}

/** 5. Simon */
export function SimonGame({ onBack }: GameBack) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const colors = ["#3f5d45", "#c45c26", "#2f5d9f", "#b08900"] as const;
  const [seq, setSeq] = useState<number[]>([]);
  const [lit, setLit] = useState<number | null>(null);
  const [input, setInput] = useState<number[]>([]);
  const [phase, setPhase] = useState<"idle" | "watch" | "play" | "over">(
    "idle",
  );
  const [level, setLevel] = useState(0);
  const lock = useRef(false);

  async function playSeq(next: number[]) {
    setPhase("watch");
    lock.current = true;
    for (const n of next) {
      setLit(n);
      await new Promise((r) => setTimeout(r, 420));
      setLit(null);
      await new Promise((r) => setTimeout(r, 160));
    }
    lock.current = false;
    setInput([]);
    setPhase("play");
  }

  function start() {
    const first = [Math.floor(Math.random() * 4)];
    setSeq(first);
    setLevel(1);
    setPhase("watch");
    void playSeq(first);
  }

  function press(i: number) {
    if (phase !== "play" || lock.current) return;
    const next = [...input, i];
    setInput(next);
    setLit(i);
    window.setTimeout(() => setLit(null), 180);
    const idx = next.length - 1;
    if (next[idx] !== seq[idx]) {
      setPhase("over");
      return;
    }
    if (next.length === seq.length) {
      const grown = [...seq, Math.floor(Math.random() * 4)];
      setSeq(grown);
      setLevel(grown.length);
      window.setTimeout(() => void playSeq(grown), 500);
    }
  }

  return (
    <GameShell
      title={da ? "Simon" : "Simon"}
      hint={
        da
          ? "Gentag farvesekvensen. Den bliver ét trin længere for hvert niveau."
          : "Repeat the color sequence. It grows by one step each level."
      }
      banner={
        phase === "over"
          ? da
            ? `Forkert. Du nåede niveau ${level}.`
            : `Wrong. You reached level ${level}.`
          : null
      }
      onNew={start}
      onBack={onBack}
      newLabel={da ? "Start" : "Start"}
      backLabel={da ? "Tilbage" : "Back"}
      footer={
        <p className="text-xs text-muted">
          {da ? "Niveau" : "Level"}: {level || "—"} ·{" "}
          {phase === "watch"
            ? da
              ? "Se"
              : "Watch"
            : phase === "play"
              ? da
                ? "Din tur"
                : "Your turn"
              : da
                ? "Klar"
                : "Ready"}
        </p>
      }
    >
      <div className="mx-auto grid max-w-xs grid-cols-2 gap-3">
        {colors.map((color, i) => (
          <button
            key={color}
            type="button"
            onClick={() => press(i)}
            className="kit-touch-target aspect-square min-h-24 rounded-[16px] border border-border transition-opacity duration-100"
            style={{
              background: color,
              opacity: lit === i ? 1 : 0.45,
            }}
            aria-label={`Color ${i + 1}`}
          />
        ))}
      </div>
      {phase === "idle" ? (
        <button type="button" className={primaryBtnClass} onClick={start}>
          {da ? "Start sekvens" : "Start sequence"}
        </button>
      ) : null}
    </GameShell>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { primaryBtnClass, secondaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { usePageVisible } from "@/hooks/usePageVisible";
import { isEditableKeyboardTarget } from "@/lib/keyboard";

const HIGH_SCORE_KEY = "kit-runavoid-high";
const W = 480;
const H = 240;
const GROUND = H - 36;
const PLAYER_W = 22;
const PLAYER_H = 34;
const GRAVITY = 2200;
const JUMP_V = -780;
const BASE_SPEED = 220;
const MAX_SPEED = 420;

type Phase = "ready" | "running" | "paused" | "over";

type Obstacle = {
  x: number;
  w: number;
  h: number;
};

function readHighScore() {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(HIGH_SCORE_KEY);
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

function hitTest(
  px: number,
  py: number,
  pw: number,
  ph: number,
  o: Obstacle,
) {
  const ox = o.x;
  const oy = GROUND - o.h;
  return (
    px < ox + o.w &&
    px + pw > ox &&
    py < oy + o.h &&
    py + ph > oy
  );
}

export function RunAvoidTool() {
  const { locale } = useLanguage();
  const da = locale === "da";

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<Phase>("ready");
  const playerYRef = useRef(GROUND - PLAYER_H);
  const velYRef = useRef(0);
  const groundedRef = useRef(true);
  const obstaclesRef = useRef<Obstacle[]>([]);
  const spawnInRef = useRef(1.2);
  const speedRef = useRef(BASE_SPEED);
  const distanceRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const runCycleRef = useRef(0);

  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const pageVisible = usePageVisible();

  phaseRef.current = phase;

  useEffect(() => {
    setHighScore(readHighScore());
  }, []);

  const draw = useCallback((scoreNow: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const fg = styles.getPropertyValue("--foreground").trim() || "#141414";
    const accent = styles.getPropertyValue("--accent").trim() || "#3f5d45";
    const surface = styles.getPropertyValue("--surface").trim() || "#ffffff";
    const border = styles.getPropertyValue("--border").trim() || "#d8d8d2";
    const bg = styles.getPropertyValue("--background").trim() || "#fafaf8";

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // ground
    ctx.fillStyle = border;
    ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = surface;
    ctx.fillRect(0, GROUND, W, 3);

    // distant dashes for motion
    const scroll = (distanceRef.current * 0.35) % 48;
    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = -scroll; x < W + 48; x += 48) {
      ctx.moveTo(x, GROUND + 16);
      ctx.lineTo(x + 22, GROUND + 16);
    }
    ctx.stroke();

    // obstacles
    for (const o of obstaclesRef.current) {
      const oy = GROUND - o.h;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(o.x, oy, o.w, o.h, 4);
      ctx.fill();
    }

    // player
    const px = 56;
    const py = playerYRef.current;
    const bob = groundedRef.current
      ? Math.sin(runCycleRef.current) * 2
      : 0;
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.roundRect(px, py + bob, PLAYER_W, PLAYER_H - bob, 5);
    ctx.fill();
    // eye
    ctx.fillStyle = surface;
    ctx.fillRect(px + 13, py + 8 + bob, 4, 4);

    // score HUD
    ctx.fillStyle = fg;
    ctx.font = "600 13px ui-sans-serif, system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(String(scoreNow), 12, 22);
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastTsRef.current = null;
  }, []);

  const endGame = useCallback(() => {
    phaseRef.current = "over";
    setPhase("over");
    stopLoop();
    const finalScore = Math.floor(distanceRef.current);
    setScore(finalScore);
    setHighScore((prev) => {
      if (finalScore <= prev) return prev;
      window.localStorage.setItem(HIGH_SCORE_KEY, String(finalScore));
      return finalScore;
    });
    draw(finalScore);
  }, [draw, stopLoop]);

  useEffect(() => {
    if (!pageVisible && phaseRef.current === "running") {
      phaseRef.current = "paused";
      setPhase("paused");
      stopLoop();
    }
  }, [pageVisible, stopLoop]);

  const tick = useCallback(
    (ts: number) => {
      if (phaseRef.current !== "running") return;
      const last = lastTsRef.current ?? ts;
      lastTsRef.current = ts;
      const dt = Math.min(0.04, (ts - last) / 1000);

      speedRef.current = Math.min(
        MAX_SPEED,
        BASE_SPEED + distanceRef.current * 0.35,
      );
      distanceRef.current += speedRef.current * dt;
      const scoreNow = Math.floor(distanceRef.current);
      setScore(scoreNow);

      if (!groundedRef.current) {
        velYRef.current += GRAVITY * dt;
        playerYRef.current += velYRef.current * dt;
        if (playerYRef.current >= GROUND - PLAYER_H) {
          playerYRef.current = GROUND - PLAYER_H;
          velYRef.current = 0;
          groundedRef.current = true;
        }
      } else {
        runCycleRef.current += dt * (speedRef.current / 40);
      }

      spawnInRef.current -= dt;
      if (spawnInRef.current <= 0) {
        const tall = Math.random() > 0.55;
        obstaclesRef.current.push({
          x: W + 10,
          w: tall ? 18 + Math.random() * 8 : 26 + Math.random() * 16,
          h: tall ? 38 + Math.random() * 18 : 22 + Math.random() * 10,
        });
        const gap = 1.05 + Math.random() * 0.85 - Math.min(0.45, distanceRef.current / 4000);
        spawnInRef.current = Math.max(0.55, gap);
      }

      const px = 56;
      const py = playerYRef.current;
      const next: Obstacle[] = [];
      for (const o of obstaclesRef.current) {
        o.x -= speedRef.current * dt;
        if (o.x + o.w < -20) continue;
        if (hitTest(px, py, PLAYER_W, PLAYER_H, o)) {
          endGame();
          return;
        }
        next.push(o);
      }
      obstaclesRef.current = next;

      draw(scoreNow);
      rafRef.current = requestAnimationFrame(tick);
    },
    [draw, endGame],
  );

  const startLoop = useCallback(() => {
    stopLoop();
    lastTsRef.current = null;
    rafRef.current = requestAnimationFrame(tick);
  }, [stopLoop, tick]);

  const resetWorld = useCallback(() => {
    playerYRef.current = GROUND - PLAYER_H;
    velYRef.current = 0;
    groundedRef.current = true;
    obstaclesRef.current = [];
    spawnInRef.current = 1.1;
    speedRef.current = BASE_SPEED;
    distanceRef.current = 0;
    runCycleRef.current = 0;
    setScore(0);
    draw(0);
  }, [draw]);

  const start = useCallback(() => {
    resetWorld();
    phaseRef.current = "running";
    setPhase("running");
    startLoop();
  }, [resetWorld, startLoop]);

  const togglePause = useCallback(() => {
    if (phaseRef.current === "running") {
      phaseRef.current = "paused";
      setPhase("paused");
      stopLoop();
      draw(Math.floor(distanceRef.current));
      return;
    }
    if (phaseRef.current === "paused") {
      phaseRef.current = "running";
      setPhase("running");
      startLoop();
    }
  }, [draw, startLoop, stopLoop]);

  const jump = useCallback(() => {
    if (phaseRef.current === "ready" || phaseRef.current === "over") {
      start();
      return;
    }
    if (phaseRef.current !== "running") return;
    if (!groundedRef.current) return;
    groundedRef.current = false;
    velYRef.current = JUMP_V;
  }, [start]);

  useEffect(() => {
    draw(0);
    return () => stopLoop();
  }, [draw, stopLoop]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditableKeyboardTarget(e.target)) return;
      const key = e.key.toLowerCase();
      if (
        key === " " ||
        key === "spacebar" ||
        key === "arrowup" ||
        key === "w"
      ) {
        e.preventDefault();
        jump();
        return;
      }
      if (key === "p" || key === "escape") {
        e.preventDefault();
        togglePause();
        return;
      }
      if (key === "enter" && (phaseRef.current === "ready" || phaseRef.current === "over")) {
        e.preventDefault();
        start();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [jump, start, togglePause]);

  const status =
    phase === "ready"
      ? da
        ? "Tryk Start eller hop for at løbe."
        : "Press Start or jump to run."
      : phase === "paused"
        ? da
          ? "Pauset. Tryk P for at fortsætte."
          : "Paused. Press P to continue."
        : phase === "over"
          ? da
            ? "Ramte en forhindring. Prøv igen."
            : "Hit an obstacle. Try again."
          : da
            ? "Hop over forhindringerne."
            : "Jump over the obstacles.";

  return (
    <div className="kit-tool mx-auto max-w-lg space-y-4">
      <p className="text-sm leading-relaxed text-muted">
        {da
          ? "Løb fremad og hop over forhindringerne. Tempoet stiger undervejs. Mellemrum, pil op eller knappen under banen hopper."
          : "Run forward and jump over obstacles. Speed rises as you go. Space, Up arrow, or the button under the track jumps."}
      </p>

      <div className="flex items-center justify-between gap-3 text-sm">
        <div className="space-y-0.5">
          <p className="font-medium text-foreground">
            {da ? "Distance" : "Distance"}: {score}
          </p>
          <p className="text-muted">
            {da ? "Rekord" : "Best"}: {highScore}
          </p>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          {phase === "running" || phase === "paused" ? (
            <button
              type="button"
              className={secondaryBtnClass}
              onClick={togglePause}
            >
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

      <div className="relative overflow-hidden rounded-[12px] border border-border">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="kit-game-stage bg-background"
          onPointerDown={(e) => {
            e.preventDefault();
            jump();
          }}
          role="img"
          aria-label={da ? "Løbebane" : "Runner track"}
        />
        {phase !== "running" ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/50 px-4 text-center backdrop-blur-[1px]">
            <p className="text-sm font-medium text-foreground">{status}</p>
          </div>
        ) : null}
      </div>

      <button
        type="button"
        className={`${primaryBtnClass} w-full py-3`}
        onClick={jump}
        onPointerDown={(e) => {
          e.preventDefault();
          jump();
        }}
      >
        {da ? "Hop" : "Jump"}
      </button>
    </div>
  );
}

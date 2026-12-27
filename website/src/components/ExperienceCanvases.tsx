import { useEffect, useRef } from "react";
import { computeWipeRatio, WIPE_COMPLETION_THRESHOLD } from "../lib/experience-scenes";

/**
 * Scene 1: Interactive crimson viscous liquid veil with dark ink wood-grain
 * and an ink-hatched reaching hand entering from the right.
 * Dragging distorts the crimson surface and wipes it away to reveal Scene 2.
 */
export function LiquidVeilCanvas({
  reducedMotion,
  onProgress,
  onComplete,
  onInteract,
}: {
  reducedMotion: boolean;
  onProgress: (ratio: number) => void;
  onComplete: () => void;
  onInteract: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const doneRef = useRef(false);
  const callbacksRef = useRef({ onProgress, onComplete, onInteract });
  callbacksRef.current = { onProgress, onComplete, onInteract };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const GRID_X = 20;
    const GRID_Y = 12;
    const cleared = new Uint8Array(GRID_X * GRID_Y);
    let clearedCount = 0;

    let dragging = false;
    let pointerX = window.innerWidth * 0.85;
    let pointerY = window.innerHeight * 0.52;
    let smoothX = pointerX;
    let smoothY = pointerY;
    let velX = 0;
    let velY = 0;
    let ripple = 0;
    let time = 0;
    let frame = 0;

    const mask = document.createElement("canvas");
    maskCanvasRef.current = mask;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      mask.width = w;
      mask.height = h;
      const mctx = mask.getContext("2d");
      if (mctx) {
        mctx.globalCompositeOperation = "source-over";
        mctx.fillStyle = "#ffffff";
        mctx.fillRect(0, 0, w, h);
      }
    };

    const stampWipe = (x: number, y: number, radius: number) => {
      const mctx = mask.getContext("2d");
      if (!mctx) return;
      mctx.globalCompositeOperation = "destination-out";
      const grad = mctx.createRadialGradient(x, y, radius * 0.35, x, y, radius);
      grad.addColorStop(0, "rgba(0,0,0,1)");
      grad.addColorStop(0.75, "rgba(0,0,0,0.92)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      mctx.fillStyle = grad;
      mctx.beginPath();
      mctx.arc(x, y, radius, 0, Math.PI * 2);
      mctx.fill();

      const w = mask.width || 1;
      const h = mask.height || 1;
      const rCellsX = Math.max(1, Math.ceil((radius / w) * GRID_X));
      const rCellsY = Math.max(1, Math.ceil((radius / h) * GRID_Y));
      const gx = Math.floor((x / w) * GRID_X);
      const gy = Math.floor((y / h) * GRID_Y);
      for (let dy = -rCellsY; dy <= rCellsY; dy += 1) {
        for (let dx = -rCellsX; dx <= rCellsX; dx += 1) {
          const cx = gx + dx;
          const cy = gy + dy;
          if (cx < 0 || cy < 0 || cx >= GRID_X || cy >= GRID_Y) continue;
          const idx = cy * GRID_X + cx;
          if (!cleared[idx]) {
            cleared[idx] = 1;
            clearedCount += 1;
          }
        }
      }

      const ratio = computeWipeRatio(clearedCount, GRID_X * GRID_Y);
      callbacksRef.current.onProgress(ratio);
      if (ratio >= WIPE_COMPLETION_THRESHOLD && !doneRef.current) {
        doneRef.current = true;
        callbacksRef.current.onComplete();
      }
    };

    const drawInkHand = (w: number, h: number, hx: number, hy: number) => {
      ctx.save();
      const reachX = Math.max(w * 0.25, Math.min(w * 0.94, hx));
      const reachY = Math.max(h * 0.2, Math.min(h * 0.82, hy));
      const armStartX = w + 60;
      const armStartY = reachY + 26;

      // Bold black-and-white graphic-novel reaching forearm & gloved hand
      ctx.fillStyle = "#f5f1e8";
      ctx.strokeStyle = "#09090b";
      ctx.lineWidth = 3.2;

      ctx.beginPath();
      ctx.moveTo(armStartX, armStartY - 46);
      ctx.quadraticCurveTo(reachX + 120, reachY - 38, reachX + 42, reachY - 32);
      // Four stylized ink fingers splayed forward
      ctx.lineTo(reachX - 24, reachY - 36);
      ctx.quadraticCurveTo(reachX - 42, reachY - 26, reachX - 22, reachY - 16);
      ctx.lineTo(reachX + 18, reachY - 12);
      ctx.lineTo(reachX - 38, reachY - 6);
      ctx.quadraticCurveTo(reachX - 52, reachY + 4, reachX - 30, reachY + 12);
      ctx.lineTo(reachX + 16, reachY + 10);
      ctx.lineTo(reachX - 28, reachY + 24);
      ctx.quadraticCurveTo(reachX - 40, reachY + 34, reachX - 18, reachY + 38);
      ctx.lineTo(reachX + 48, reachY + 34);
      ctx.quadraticCurveTo(reachX + 130, reachY + 44, armStartX, armStartY + 54);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Heavy graphic-novel ink hatching along the sleeve/wrist
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 18; i += 1) {
        const sx = reachX + 34 + i * 16;
        ctx.beginPath();
        ctx.moveTo(sx, reachY - 28 + (i % 3) * 4);
        ctx.lineTo(sx - 12, reachY + 30 - (i % 2) * 6);
        ctx.stroke();
      }
      // Subtle molten-gold left-knuckle Echo scar seam across the hand
      ctx.strokeStyle = "#e8b95a";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(reachX + 8, reachY - 16);
      ctx.lineTo(reachX + 26, reachY + 2);
      ctx.lineTo(reachX + 16, reachY + 18);
      ctx.stroke();
      ctx.restore();
    };

    const paint = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Draw distorted crimson liquid veil onto an offscreen pass masked by wiped strokes
      const m = maskCanvasRef.current;
      if (m) {
        ctx.save();
        // Deep oxblood-crimson viscous veil so wiping exposes stark hatched parchment & bright orb underneath
        ctx.fillStyle = "#9b111e";
        ctx.fillRect(0, 0, w, h);

        // Dark ink wood-grain / liquid striations that bend around drag velocity
        const bend = Math.max(-90, Math.min(90, velX * 1.8));
        ctx.strokeStyle = "rgba(9, 6, 8, 0.45)";
        for (let i = 0; i < 42; i += 1) {
          const baseY = (i / 41) * h;
          ctx.lineWidth = i % 4 === 0 ? 2.4 : 1.1;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 48) {
            const dist = Math.hypot(x - smoothX, baseY - smoothY);
            const pull = Math.exp(-dist / 260) * (ripple * 28 + bend * 0.6);
            const wave =
              Math.sin(x * 0.008 + time * 0.04 + i * 0.55) * (9 + ripple * 14) +
              pull * Math.sin(dist * 0.03 - time * 0.12);
            const y = baseY + wave;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        // Apply the erased liquid mask so wiped regions turn transparent to reveal Scene 2
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(m, 0, 0, w, h);
        ctx.restore();
      }

      // Draw the black-and-white ink-hatched hand above the crimson veil
      drawInkHand(w, h, smoothX + 24, smoothY);

      smoothX += (pointerX - smoothX) * 0.2;
      smoothY += (pointerY - smoothY) * 0.2;
      velX *= 0.86;
      velY *= 0.86;
      ripple *= 0.94;
      if (!reducedMotion) time += 1;
    };

    const tick = () => {
      paint();
      frame = window.requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      pointerX = e.clientX;
      pointerY = e.clientY;
      ripple = 1;
      callbacksRef.current.onInteract();
      stampWipe(e.clientX, e.clientY, Math.max(88, window.innerWidth * 0.085));
    };

    const onMove = (e: PointerEvent) => {
      velX = e.clientX - pointerX;
      velY = e.clientY - pointerY;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!dragging) return;
      ripple = Math.min(1.6, ripple + 0.24);
      const speed = Math.hypot(velX, velY);
      const radius = Math.min(155, Math.max(86, window.innerWidth * 0.08 + speed * 0.55));
      stampWipe(e.clientX, e.clientY, radius);
    };

    const onUp = () => {
      dragging = false;
    };

    resize();
    paint();
    if (!reducedMotion) frame = window.requestAnimationFrame(tick);

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="exp-liquid-canvas"
      aria-label="Interactive crimson liquid veil — drag to wipe away"
    />
  );
}

/**
 * Rapid full-screen jagged black-and-white ink-static vertical wipe transition.
 */
export function StaticInkWipe({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;

    let frame = 0;
    const start = performance.now();
    const duration = 460;

    const draw = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      ctx.clearRect(0, 0, w, h);

      // Band sweeps rapidly from bottom to top with jagged black/white hatched teeth
      const bandHeight = h * 0.65;
      const topY = h - p * (h + bandHeight);

      ctx.fillStyle = "#09090b";
      ctx.beginPath();
      ctx.moveTo(0, topY + bandHeight);
      for (let x = 0; x <= w; x += 18) {
        const jag = Math.sin(x * 0.14 + now * 0.06) * 34 + (Math.random() - 0.5) * 42;
        ctx.lineTo(x, topY + jag);
      }
      ctx.lineTo(w, topY + bandHeight);
      ctx.closePath();
      ctx.fill();

      // White vertical ink-static scanlines slashing upward
      for (let i = 0; i < 64; i += 1) {
        const sx = Math.random() * w;
        const sy = topY + Math.random() * bandHeight;
        const len = 30 + Math.random() * 140;
        ctx.strokeStyle = i % 5 === 0 ? "#e8b95a" : "#f5f1e8";
        ctx.lineWidth = i % 3 === 0 ? 3 : 1.3;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + (Math.random() - 0.5) * 14, sy + len);
        ctx.stroke();
      }

      if (p < 1) frame = window.requestAnimationFrame(draw);
    };

    frame = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(frame);
  }, [active, reducedMotion]);

  if (!active || reducedMotion) return null;
  return <canvas ref={canvasRef} className="exp-static-wipe" aria-hidden="true" />;
}

/**
 * Scene 7: Shatters the stark parchment-white hatched panel into jagged
 * ink-hatched pillar shards that tumble downward against deep crimson.
 */
export function ShatterCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    type Shard = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      rot: number;
      vrot: number;
      pts: Array<[number, number]>;
      gold: boolean;
    };

    const cols = 8;
    const rows = 5;
    const cellW = w / cols;
    const cellH = h / rows;
    const shards: Shard[] = [];

    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const cx = (c + 0.5) * cellW;
        const cy = (r + 0.5) * cellH;
        const dx = cx - w * 0.5;
        const dy = cy - h * 0.45;
        const pts: Array<[number, number]> = [
          [-cellW * 0.54, -cellH * 0.42 + (Math.random() - 0.5) * 26],
          [cellW * 0.48, -cellH * 0.52 + (Math.random() - 0.5) * 24],
          [cellW * 0.56, cellH * 0.46 + (Math.random() - 0.5) * 28],
          [-cellW * 0.44, cellH * 0.54 + (Math.random() - 0.5) * 24],
        ];
        shards.push({
          x: cx,
          y: cy,
          vx: (dx / Math.max(1, w)) * 10 + (Math.random() - 0.5) * 4.5,
          vy: -3 - Math.random() * 6 + (dy / Math.max(1, h)) * 5,
          rot: (Math.random() - 0.5) * 0.25,
          vrot: (Math.random() - 0.5) * 0.08,
          pts,
          gold: (r + c) % 9 === 0,
        });
      }
    }

    let frame = 0;
    let ticks = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const s of shards) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.58;
        s.rot += s.vrot;
        if (s.y < h + 260) alive = true;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.fillStyle = s.gold ? "#e8b95a" : "#f5f1e8";
        ctx.strokeStyle = "#09090b";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        s.pts.forEach(([px, py], i) => {
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Ink hatching lines across every falling shard
        ctx.strokeStyle = "rgba(9, 9, 11, 0.55)";
        ctx.lineWidth = 1.2;
        for (let k = -2; k <= 2; k += 1) {
          ctx.beginPath();
          ctx.moveTo(k * 16 - 14, -cellH * 0.36);
          ctx.lineTo(k * 16 + 10, cellH * 0.36);
          ctx.stroke();
        }
        ctx.restore();
      }
      ticks += 1;
      if (alive && ticks < 180) {
        frame = window.requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    frame = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(frame);
  }, [reducedMotion]);

  if (reducedMotion) return null;
  return <canvas ref={canvasRef} className="exp-shatter-canvas" aria-hidden="true" />;
}

import { useEffect, useRef } from "react";

type Drop = {
  x: number;
  y: number;
  len: number;
  speed: number;
  drift: number;
  alpha: number;
  width: number;
};

type Ash = {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
  warm: boolean;
};

type Mist = {
  x: number;
  y: number;
  rx: number;
  ry: number;
  drift: number;
  alpha: number;
};

function makeDrops(
  width: number,
  height: number,
  count: number,
  layer: "far" | "mid" | "near",
): Drop[] {
  return Array.from({ length: count }, () => {
    if (layer === "far") {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        len: 6 + Math.random() * 8,
        speed: 3.2 + Math.random() * 2.4,
        drift: 0.4 + Math.random() * 0.5,
        alpha: 0.08 + Math.random() * 0.16,
        width: 0.6,
      };
    }
    if (layer === "near") {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        len: 18 + Math.random() * 22,
        speed: 11 + Math.random() * 8,
        drift: 1.6 + Math.random() * 1.5,
        alpha: 0.28 + Math.random() * 0.38,
        width: 1.35,
      };
    }
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      len: 10 + Math.random() * 16,
      speed: 7 + Math.random() * 6,
      drift: 1 + Math.random() * 1.1,
      alpha: 0.16 + Math.random() * 0.3,
      width: 1,
    };
  });
}

function makeAsh(width: number, height: number, count: number): Ash[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.9 + Math.random() * 1.9,
    vy: 0.45 + Math.random() * 1.05,
    vx: -0.25 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.18 + Math.random() * 0.42,
    warm: Math.random() > 0.28,
  }));
}

function makeMist(width: number, height: number): Mist[] {
  return Array.from({ length: 7 }, () => ({
    x: Math.random() * width,
    y: height * (0.55 + Math.random() * 0.4),
    rx: 80 + Math.random() * 160,
    ry: 18 + Math.random() * 28,
    drift: 0.08 + Math.random() * 0.16,
    alpha: 0.03 + Math.random() * 0.04,
  }));
}

export function WitnessRain({ reduced }: { reduced: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let t = 0;
    let drops: Drop[] = [];
    let ash: Ash[] = [];
    let mist: Mist[] = [];

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const area = Math.min(width * height, 2_400_000);
      drops = [
        ...makeDrops(width, height, Math.min(110, Math.round(area / 15000)), "far"),
        ...makeDrops(width, height, Math.min(130, Math.round(area / 12000)), "mid"),
        ...makeDrops(width, height, Math.min(60, Math.round(area / 28000)), "near"),
      ];
      ash = makeAsh(width, height, Math.min(54, Math.max(20, Math.round(area / 32000))));
      mist = makeMist(width, height);
    };

    const paint = (animate: boolean) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      for (const cloud of mist) {
        const gradient = ctx.createRadialGradient(
          cloud.x,
          cloud.y,
          4,
          cloud.x,
          cloud.y,
          cloud.rx,
        );
        gradient.addColorStop(0, `rgba(196, 210, 224, ${cloud.alpha})`);
        gradient.addColorStop(1, "rgba(196, 210, 224, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(cloud.x, cloud.y, cloud.rx, cloud.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        if (animate) {
          cloud.x += cloud.drift;
          if (cloud.x - cloud.rx > width) cloud.x = -cloud.rx;
        }
      }

      for (const drop of drops) {
        ctx.strokeStyle = `rgba(220, 230, 240, ${drop.alpha})`;
        ctx.lineWidth = drop.width;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - drop.drift, drop.y + drop.len);
        ctx.stroke();
        if (animate) {
          drop.y += drop.speed;
          drop.x -= drop.drift * 0.35;
          if (drop.y > height) {
            drop.y = -drop.len;
            drop.x = Math.random() * width;
          }
        }
      }

      for (const fleck of ash) {
        const shimmer = animate ? 0.65 + 0.35 * Math.sin(t * 0.04 + fleck.phase) : 0.85;
        const a = fleck.alpha * shimmer;
        ctx.fillStyle = fleck.warm
          ? `rgba(232, 185, 90, ${a.toFixed(3)})`
          : `rgba(208, 108, 72, ${(a * 0.82).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(fleck.x, fleck.y, fleck.r, 0, Math.PI * 2);
        ctx.fill();
        if (animate) {
          fleck.y += fleck.vy;
          fleck.x += fleck.vx + Math.sin(t * 0.02 + fleck.phase) * 0.25;
          if (fleck.y > height + 8) {
            fleck.y = -6;
            fleck.x = Math.random() * width;
          }
          if (fleck.x < -8) fleck.x = width + 6;
          if (fleck.x > width + 8) fleck.x = -6;
        }
      }
      if (animate) t += 1;
    };

    const tick = () => {
      paint(true);
      frame = window.requestAnimationFrame(tick);
    };

    resize();
    paint(false);
    if (!reduced) frame = window.requestAnimationFrame(tick);

    const onResize = () => {
      resize();
      if (reduced) paint(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="witness-rain"
      data-reduced={reduced ? "true" : "false"}
      aria-hidden="true"
    />
  );
}

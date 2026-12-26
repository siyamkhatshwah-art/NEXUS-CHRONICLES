export type OvertureMode = "void" | "orbit" | "shatter" | "title" | "dust";

type Particle = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  phase: number;
  ring: number;
  angle: number;
  radius: number;
  speed: number;
};

const COLORS = ["#e4b15a", "#f3efe6", "#e7a0b8", "#d8b36a"];

export class OvertureEngine {
  readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private mode: OvertureMode = "void";
  private width = 0;
  private height = 0;
  private dpr = 1;
  private raf = 0;
  private running = false;
  private pointer = { x: -9999, y: -9999, active: false };
  private shock = 0;
  private slash = 0;
  private titlePoints: Array<[number, number]> = [];
  private reduced = false;

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D context unavailable");
    this.canvas = canvas;
    this.ctx = ctx;
  }

  start(reduced: boolean) {
    this.reduced = reduced;
    this.resize();
    this.running = true;
    const loop = (now: number) => {
      if (!this.running) return;
      this.frame(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.seed();
    this.sampleTitle();
    this.assign();
  }

  setPointer(x: number, y: number, active: boolean) {
    this.pointer = { x, y, active };
  }

  setMode(mode: OvertureMode) {
    this.mode = mode;
    if (mode === "shatter") {
      for (const particle of this.particles) {
        const dx = particle.x - this.width / 2;
        const dy = particle.y - this.height * 0.42;
        const dist = Math.hypot(dx, dy) || 1;
        const force = 40 + Math.random() * 160;
        particle.vx = (dx / dist) * force;
        particle.vy = (dy / dist) * force;
      }
    }
    this.assign();
  }

  strike() {
    this.shock = 8;
  }

  cut() {
    this.slash = 1;
  }

  private count() {
    return this.width < 700 ? 2000 : 2400;
  }

  private seed() {
    const count = this.count();
    if (this.particles.length === count) return;
    this.particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      tx: Math.random() * this.width,
      ty: Math.random() * this.height,
      vx: 0,
      vy: 0,
      size: 0.7 + Math.random() * 1.5,
      color: COLORS[index % COLORS.length],
      phase: Math.random() * Math.PI * 2,
      ring: index % 3,
      angle: Math.random() * Math.PI * 2,
      radius: 70 + (index % 3) * 46 + Math.random() * 10,
      speed: 0.004 + (index % 3) * 0.0018,
    }));
  }

  private sampleTitle() {
    const offscreen = document.createElement("canvas");
    const fontSize = Math.min(this.width * 0.11, this.width < 700 ? 42 : 92);
    offscreen.width = this.width;
    offscreen.height = Math.ceil(fontSize * 2.4);
    const ctx = offscreen.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `600 ${fontSize}px "Cormorant Garamond", serif`;
    if (this.width < 700) {
      ctx.fillText("NEXUS", this.width / 2, offscreen.height * 0.34);
      ctx.fillText("CHRONICLES", this.width / 2, offscreen.height * 0.7);
    } else {
      ctx.fillText("NEXUS CHRONICLES", this.width / 2, offscreen.height / 2);
    }
    const data = ctx.getImageData(0, 0, offscreen.width, offscreen.height).data;
    const points: Array<[number, number]> = [];
    const step = this.width < 700 ? 2 : 3;
    const originY = this.height * 0.42 - offscreen.height / 2;
    for (let y = 0; y < offscreen.height; y += step) {
      for (let x = 0; x < offscreen.width; x += step) {
        if (data[(y * offscreen.width + x) * 4 + 3] > 140) {
          points.push([x, y + originY]);
        }
      }
    }
    this.titlePoints = points;
  }

  private assign() {
    const cx = this.width / 2;
    const cy = this.height * 0.42;
    for (let i = 0; i < this.particles.length; i += 1) {
      const particle = this.particles[i];
      if (this.mode === "title" && this.titlePoints.length) {
        const point = this.titlePoints[i % this.titlePoints.length];
        particle.tx = point[0] + (Math.random() - 0.5) * 1.6;
        particle.ty = point[1] + (Math.random() - 0.5) * 1.6;
      } else if (this.mode === "orbit" || this.mode === "shatter") {
        particle.tx = cx;
        particle.ty = cy;
      } else if (this.mode === "dust") {
        particle.tx = Math.random() * this.width;
        particle.ty = Math.random() * this.height;
      }
    }
  }

  private project(particle: Particle, time: number) {
    const cx = this.width / 2;
    const cy = this.height * 0.42;
    const tilt = [-0.55, 0.72, 1.15][particle.ring];
    const spin = time * particle.speed * (particle.ring === 1 ? -1 : 1);
    const angle = particle.angle + spin * 60;
    const x = Math.cos(angle) * particle.radius;
    const y = Math.sin(angle) * particle.radius;
    const y2 = y * Math.cos(tilt);
    const z = y * Math.sin(tilt);
    const depth = 1 + z / 420;
    return {
      x: cx + x * depth,
      y: cy + y2 * depth,
      depth,
    };
  }

  private frame(now: number) {
    const time = now / 1000;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.fillStyle = "#07080c";
    ctx.fillRect(0, 0, this.width, this.height);

    if (this.shock > 0) {
      ctx.strokeStyle = `rgba(228, 177, 90, ${Math.max(0, 1 - this.shock / 280)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(this.width / 2, this.height * 0.42, this.shock, 0, Math.PI * 2);
      ctx.stroke();
      this.shock += 7;
      if (this.shock > 280) this.shock = 0;
    }

    if (this.slash > 0) {
      ctx.save();
      ctx.strokeStyle = `rgba(243, 239, 230, ${this.slash})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(this.width * 0.08, this.height * 0.78);
      ctx.lineTo(this.width * 0.92, this.height * 0.18);
      ctx.stroke();
      ctx.restore();
      this.slash *= 0.92;
      if (this.slash < 0.04) this.slash = 0;
    }

    ctx.globalCompositeOperation = "lighter";
    for (const particle of this.particles) {
      if (this.mode === "orbit" && !this.reduced) {
        const projected = this.project(particle, time);
        particle.tx = projected.x;
        particle.ty = projected.y;
      } else if (this.mode === "dust") {
        particle.ty -= 0.25 + (particle.phase % 0.4);
        particle.tx += Math.sin(time + particle.phase) * 0.25;
        if (particle.ty < -8) {
          particle.ty = this.height + 8;
          particle.y = particle.ty;
        }
      } else if (this.mode === "void") {
        particle.tx += Math.sin(time * 0.4 + particle.phase) * 0.15;
        particle.ty += Math.cos(time * 0.3 + particle.phase) * 0.15;
      }

      particle.x += (particle.tx - particle.x) * (this.mode === "title" ? 0.08 : 0.045);
      particle.y += (particle.ty - particle.y) * (this.mode === "title" ? 0.08 : 0.045);
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= 0.9;
      particle.vy *= 0.9;

      if (this.pointer.active) {
        const dx = particle.x - this.pointer.x;
        const dy = particle.y - this.pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 0.1) {
          const force = ((110 - dist) / 110) * 8;
          particle.x += (dx / dist) * force;
          particle.y += (dy / dist) * force;
        }
      }

      const twinkle = 0.45 + 0.4 * Math.sin(time * 2.2 + particle.phase);
      ctx.globalAlpha = this.mode === "void" ? twinkle * 0.35 : twinkle;
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }
}

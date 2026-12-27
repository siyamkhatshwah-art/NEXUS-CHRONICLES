import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assetUrl } from "../lib/asset";
import { createOvertureAudio } from "../lib/overture-audio";
import { OvertureEngine, type OvertureMode } from "../lib/overture-engine";
import { useReducedMotion } from "../lib/motion";

const LINES = [
  "Reality can be rewritten.",
  "Memory cannot be commanded.",
  "Every Axiom demands a Debt.",
  "And the Seventh Throne remains empty.",
];

const FRAMES = [
  { src: assetUrl("media/char-kuroh.webp"), card: "THE FACTS REMAIN." },
  { src: assetUrl("media/char-saelith.webp"), card: "THE WARMTH DOES NOT." },
  { src: assetUrl("media/char-veyra-nul.webp"), card: "WHAT A STORY EXCLUDES STILL SHAPES WHAT REMAINS." },
  { src: assetUrl("media/char-chronicler.webp"), card: "THE CHRONICLER CANNOT CREATE TRUTH." },
  { src: assetUrl("media/ep01-facts-of-you.webp"), card: "SEASON 3 — THE UNWRITTEN TESTIMONY" },
];

type Act = "bell" | "engine" | "hairline" | "title" | "frames" | "end";

export function OverturePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<OvertureEngine | null>(null);
  const audioRef = useRef<ReturnType<typeof createOvertureAudio> | null>(null);
  const timers = useRef<number[]>([]);
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const [act, setAct] = useState<Act>("bell");
  const [line, setLine] = useState(-1);
  const [frame, setFrame] = useState(0);
  const [muted, setMuted] = useState(false);
  const [runId, setRunId] = useState(0);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new OvertureEngine(canvas);
    engineRef.current = engine;
    engine.start(reduced);
    void document.fonts?.ready.then(() => engine.resize());
    const onResize = () => engine.resize();
    const onPointer = (event: PointerEvent) => engine.setPointer(event.clientX, event.clientY, true);
    const onLeave = () => engine.setPointer(-9999, -9999, false);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerleave", onLeave);
      engine.stop();
      engineRef.current = null;
    };
  }, [reduced, runId]);

  useEffect(() => {
    return () => {
      clearTimers();
      audioRef.current?.stop();
    };
  }, []);

  const setMode = (mode: OvertureMode) => engineRef.current?.setMode(mode);

  const strike = async () => {
    if (act !== "bell") return;
    if (!audioRef.current) audioRef.current = createOvertureAudio();
    await audioRef.current.unlock();
    audioRef.current.setMuted(muted);
    if (!reduced) audioRef.current.toll();
    engineRef.current?.strike();
    setAct("engine");
    setMode(reduced ? "title" : "orbit");
    if (reduced) {
      setLine(3);
      later(() => setAct("end"), 400);
      return;
    }
    LINES.forEach((_, index) => later(() => setLine(index), 900 + index * 1400));
    later(() => {
      setAct("hairline");
      engineRef.current?.cut();
      audioRef.current?.hairline();
      setMode("shatter");
    }, 6800);
    later(() => {
      setAct("title");
      setMode("title");
    }, 8200);
    later(() => {
      setAct("frames");
      setMode("dust");
      setFrame(0);
    }, 11200);
    FRAMES.forEach((_, index) => later(() => setFrame(index), 11200 + index * 2400));
    later(() => setAct("end"), 11200 + FRAMES.length * 2400);
  };

  const replay = () => {
    clearTimers();
    audioRef.current?.stop();
    audioRef.current = null;
    setAct("bell");
    setLine(-1);
    setFrame(0);
    setRunId((value) => value + 1);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioRef.current?.setMuted(next);
  };

  return (
    <main className="overture" data-act={act}>
      <h1 className="overture-heading">Interactive Overture</h1>
      <canvas ref={canvasRef} className="overture-canvas" aria-hidden="true" />
      <div className="overture-controls">
        <button type="button" className="chip" onClick={() => navigate("/")}>
          Skip to Portal
        </button>
        <button type="button" className="chip" onClick={toggleMute} aria-pressed={muted}>
          {muted ? "Sound" : "Mute"}
        </button>
        {act === "end" ? (
          <button type="button" className="chip" onClick={replay}>
            Replay Overture
          </button>
        ) : null}
      </div>

      {act === "bell" ? (
        <button type="button" className="overture-bell" onClick={() => void strike()}>
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <circle cx="80" cy="80" r="62" />
            <circle cx="80" cy="80" r="46" />
            <circle cx="80" cy="80" r="30" />
            <path d="M80 28 L92 58 L124 58 L98 78 L108 110 L80 90 L52 110 L62 78 L36 58 L68 58 Z" />
            <circle cx="80" cy="80" r="8" />
          </svg>
          <span>STRIKE THE SILENT BELL</span>
        </button>
      ) : null}

      {act === "engine" && line >= 0 ? (
        <p className="overture-line" key={LINES[line]}>
          {LINES[line]}
        </p>
      ) : null}

      {reduced && act !== "bell" ? (
        <p className="overture-title-fallback">NEXUS CHRONICLES</p>
      ) : null}

      {act === "frames" || act === "end" ? (
        <figure className="overture-frame" key={FRAMES[frame].src}>
          <img src={FRAMES[frame].src} alt="" />
          <figcaption>{FRAMES[frame].card}</figcaption>
        </figure>
      ) : null}

      {reduced && act === "bell" ? (
        <p className="overture-reduced">Reduced motion is on. The overture will resolve without particle choreography.</p>
      ) : null}

      {act === "end" ? (
        <div className="overture-end">
          <Link className="button primary" to="/">
            Enter the Portal
          </Link>
        </div>
      ) : null}
    </main>
  );
}

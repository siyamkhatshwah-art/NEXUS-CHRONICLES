import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SupportNote } from "../components/SupportNote";
import { assetUrl } from "../lib/asset";
import { createRainEngine } from "../lib/rain-audio";

const PANELS = [
  {
    src: assetUrl("media/manga/manga-ch0-p1.webp"),
    title: "Panel 1 — Acoustic rain",
    caption:
      "LOWER CISTERN WARD (ANNEX 14) · VAEL · 04:22. The Engine of Echoes turns around a vacant Narrative Throne. She does not hear weather. She hears sequence.",
  },
  {
    src: assetUrl("media/manga/manga-ch0-p2.webp"),
    title: "Panel 2 — The seam",
    caption:
      "Kuroh holds a living seam above the rain-dark city. A seam is not a flaw in the world. It is the place where someone refused to let a lie seal shut.",
  },
  {
    src: assetUrl("media/manga/manga-ch0-p3.webp"),
    title: "Panel 3 — Recognition Debt",
    caption:
      "I haven't lost the facts of you. ALL SOUND DROPS OUT. NOT MUFFLED. EXCISED.",
    silence: true,
  },
  {
    src: assetUrl("media/manga/manga-ch0-p4.webp"),
    title: "Panel 4 — The omitted plate",
    caption:
      "Veyra Nul lifts the omitted plate. You kept the facts of her, Kuroh. Now ask who kept the facts of you.",
  },
] as const;

function RainRings({ shattered }: { shattered: boolean }) {
  return (
    <svg
      className={shattered ? "rain-rings shattered" : "rain-rings"}
      viewBox="0 0 400 240"
      aria-hidden="true"
    >
      <circle cx="200" cy="120" r="28" />
      <circle cx="200" cy="120" r="54" />
      <circle cx="200" cy="120" r="82" />
      <circle cx="200" cy="120" r="112" />
      {shattered ? (
        <>
          <path d="M118 62 L146 88" />
          <path d="M262 58 L238 90" />
          <path d="M96 168 L132 150" />
          <path d="M292 174 L258 148" />
        </>
      ) : null}
    </svg>
  );
}

export function ChapterZeroPage() {
  const [mode, setMode] = useState<"scroll" | "focus">("scroll");
  const [focus, setFocus] = useState(0);
  const [audioOn, setAudioOn] = useState(false);
  const [activePanel, setActivePanel] = useState(0);
  const [copied, setCopied] = useState(false);
  const engine = useRef<ReturnType<typeof createRainEngine> | null>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);

  const current = mode === "focus" ? focus : activePanel;
  const silence = current === 2;

  useEffect(() => {
    if (mode !== "scroll") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = panelRefs.current.findIndex((node) => node === visible.target);
        if (index >= 0) setActivePanel(index);
      },
      { threshold: 0.55 },
    );
    panelRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [mode]);

  useEffect(() => {
    if (!audioOn) {
      engine.current?.stop();
      engine.current = null;
      return;
    }
    if (!engine.current) {
      engine.current = createRainEngine();
      engine.current.start();
    }
    if (current === 2) engine.current.setMode("silence");
    else if (current >= 3) engine.current.setMode("tension");
    else engine.current.setMode("rain");
  }, [audioOn, current]);

  useEffect(() => () => engine.current?.stop(), []);

  useEffect(() => {
    if (mode !== "focus") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setFocus((value) => Math.min(PANELS.length - 1, value + 1));
      if (event.key === "ArrowLeft") setFocus((value) => Math.max(0, value - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode]);

  const audioLabel = useMemo(() => {
    if (!audioOn) return "Rain Acoustic Mode: OFF";
    if (current === 2) return "Rain Acoustic Mode: SILENCE";
    return "Rain Acoustic Mode: ON";
  }, [audioOn, current]);

  const copyQuote = async () => {
    const base = import.meta.env.BASE_URL || "/";
    const prefix = base.endsWith("/") ? base : `${base}/`;
    const quote = `NEXUS CHRONICLES — Chapter 0: "I haven't lost the facts of you." ${window.location.origin}${prefix}chapter-0`;
    await navigator.clipboard.writeText(quote);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const renderPanel = (index: number, focused = false) => {
    const panel = PANELS[index];
    return (
      <article
        key={panel.src}
        className={`manga-panel ${focused ? "focus" : ""} ${index === 2 ? "silence" : ""}`}
        data-panel={index + 1}
        ref={(node) => {
          panelRefs.current[index] = node;
        }}
      >
        <div className="manga-frame">
          <img src={panel.src} alt={panel.title} loading={index === 0 ? "eager" : "lazy"} />
          <RainRings shattered={index === 2} />
        </div>
        <p className="kicker mono">{panel.title}</p>
        <p>{panel.caption}</p>
      </article>
    );
  };

  return (
    <div className="page chapter-zero">
      <header className="page-head">
        <p className="kicker mono">Chapter 0</p>
        <h1>The Facts of You — Prologue</h1>
        <p>
          Four ink-and-gold panels from the premiere cold open. Rain ticks. Then, on Saelith&apos;s
          Recognition Debt beat, every sound is excised.
        </p>
      </header>
      <div className="chapter-toolbar">
        <button type="button" className={mode === "scroll" ? "chip active" : "chip"} onClick={() => setMode("scroll")}>
          Vertical scroll
        </button>
        <button type="button" className={mode === "focus" ? "chip active" : "chip"} onClick={() => setMode("focus")}>
          Panel focus
        </button>
        <button
          type="button"
          className="chip"
          aria-pressed={audioOn}
          onClick={() => setAudioOn((value) => !value)}
        >
          {audioLabel}
        </button>
      </div>

      {mode === "scroll" ? (
        <div className="manga-scroll">{PANELS.map((_, index) => renderPanel(index))}</div>
      ) : (
        <>
          {renderPanel(focus, true)}
          <div className="chapter-toolbar">
            <button type="button" className="chip" onClick={() => setFocus((value) => Math.max(0, value - 1))}>
              Previous panel
            </button>
            <button
              type="button"
              className="chip"
              onClick={() => setFocus((value) => Math.min(PANELS.length - 1, value + 1))}
            >
              Next panel
            </button>
          </div>
        </>
      )}

      <p className="chapter-status mono" aria-live="polite">
        {silence
          ? "ALL SOUND DROPS OUT. NOT MUFFLED. EXCISED."
          : current >= 3
            ? "Subtle atmospheric tension returns under Veyra Nul's cliffhanger."
            : "TICK. TICK-TICK. TICK."}
      </p>

      <div className="hero-actions chapter-end">
        <Link className="button primary" to="/story/s3-ep01?doc=story-s3-ep01-screenplay-001">
          Read Full Episode 1 Screenplay
        </Link>
        <button type="button" className="button ghost" onClick={() => void copyQuote()}>
          {copied ? "Quote copied" : "Copy Panel Quote"}
        </button>
      </div>
      <SupportNote />
    </div>
  );
}

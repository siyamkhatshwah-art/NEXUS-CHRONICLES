import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LiquidVeilCanvas,
  ShatterCanvas,
  StaticInkWipe,
} from "../components/ExperienceCanvases";
import { createExperienceAudio, type ExperienceAudio } from "../lib/experience-audio";
import {
  CHANNEL_FILL_DURATION_MS,
  ECHO_RELICS,
  FREEFALL_HOLD_DURATION_MS,
  getRelic,
  SCENE_META,
  SCENE_ORDER,
  type EchoRelicId,
  type ExperienceSceneId,
} from "../lib/experience-scenes";
import { SupportNote } from "../components/SupportNote";
import { MEDIA } from "../lib/media";
import { useReducedMotion } from "../lib/motion";

export default function ExperiencePage() {
  const reduced = useReducedMotion();
  const audioRef = useRef<ExperienceAudio | null>(null);
  const timersRef = useRef<number[]>([]);
  const holdRafRef = useRef<number>(0);

  const [scene, setScene] = useState<ExperienceSceneId>("liquid-wipe");
  const [selectedRelic, setSelectedRelic] = useState<EchoRelicId>("hairline");
  const [wipeRatio, setWipeRatio] = useState(0);
  const [staticWipe, setStaticWipe] = useState(false);
  const [eyesPanStage, setEyesPanStage] = useState<"eyes" | "pan" | "zoom">("eyes");
  const [channelFill, setChannelFill] = useState(0);
  const [channelHolding, setChannelHolding] = useState(false);
  const [freefallStage, setFreefallStage] = useState<"sip" | "swish" | "fall">("sip");
  const [freefallHold, setFreefallHold] = useState(0);
  const [muted, setMuted] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);
  const [runKey, setRunKey] = useState(0);

  // Custom circular cursor position (desktop mouse only)
  const [cursor, setCursor] = useState({ x: -200, y: -200, visible: false, active: false });

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
    if (holdRafRef.current) window.cancelAnimationFrame(holdRafRef.current);
    holdRafRef.current = 0;
  }, []);

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) audioRef.current = createExperienceAudio();
    if (!reduced) {
      audioRef.current.start();
      setAudioStarted(true);
    }
  }, [reduced]);

  useEffect(() => {
    const previous = document.title;
    document.title = "The Nexus Chronicles Experience";
    return () => {
      document.title = previous;
      clearTimers();
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, [clearTimers]);

  const fireStaticTransition = useCallback(
    (next: ExperienceSceneId) => {
      if (reduced) {
        setScene(next);
        return;
      }
      audioRef.current?.playStaticWipe();
      setStaticWipe(true);
      const swapId = window.setTimeout(() => {
        setScene(next);
      }, 210);
      const endId = window.setTimeout(() => {
        setStaticWipe(false);
      }, 480);
      timersRef.current.push(swapId, endId);
    },
    [reduced],
  );

  // Scene 2 auto-advance after dramatic silhouette beat
  useEffect(() => {
    if (scene !== "silhouette") return;
    const id = window.setTimeout(() => {
      fireStaticTransition("eyes-pedestal");
    }, reduced ? 1800 : 2300);
    timersRef.current.push(id);
    return () => window.clearTimeout(id);
  }, [scene, fireStaticTransition, reduced]);

  // Scene 3 -> 4 blinking eyes -> smooth vertical pan -> pedestal zoom
  useEffect(() => {
    if (scene !== "eyes-pedestal") return;
    if (reduced) {
      setEyesPanStage("zoom");
      return;
    }
    setEyesPanStage("eyes");
    const t1 = window.setTimeout(() => setEyesPanStage("pan"), 1150);
    const t2 = window.setTimeout(() => setEyesPanStage("zoom"), 2550);
    timersRef.current.push(t1, t2);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [scene, reduced]);

  // Scene 6 beat progression: raise vessel -> sketchy swish -> mid-air freefall
  useEffect(() => {
    if (scene !== "freefall") return;
    setFreefallHold(0);
    if (reduced) {
      setFreefallStage("fall");
      return;
    }
    setFreefallStage("sip");
    const t1 = window.setTimeout(() => {
      audioRef.current?.playStaticWipe();
      setFreefallStage("swish");
    }, 1250);
    const t2 = window.setTimeout(() => {
      setFreefallStage("fall");
    }, 1680);
    timersRef.current.push(t1, t2);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [scene, reduced]);

  // Scene 5: Hold-to-Channel fill loop
  const startChannelHold = useCallback(() => {
    if (scene !== "channel") return;
    ensureAudio();
    setChannelHolding(true);
    let last = performance.now();

    const step = (now: number) => {
      const dt = now - last;
      last = now;
      setChannelFill((prev) => {
        const next = Math.min(1, prev + dt / (reduced ? 350 : CHANNEL_FILL_DURATION_MS));
        audioRef.current?.setChannelIntensity(next);
        if (next >= 1) {
          setChannelHolding(false);
          audioRef.current?.setChannelIntensity(0);
          fireStaticTransition("freefall");
          return 1;
        }
        holdRafRef.current = window.requestAnimationFrame(step);
        return next;
      });
    };
    holdRafRef.current = window.requestAnimationFrame(step);
  }, [scene, ensureAudio, reduced, fireStaticTransition]);

  const stopChannelHold = useCallback(() => {
    setChannelHolding(false);
    if (holdRafRef.current) window.cancelAnimationFrame(holdRafRef.current);
    holdRafRef.current = 0;
    audioRef.current?.setChannelIntensity(0);
  }, []);

  // Scene 6: Hold-to-Shatter loop
  const startFreefallHold = useCallback(() => {
    if (scene !== "freefall" || freefallStage !== "fall") return;
    ensureAudio();
    let last = performance.now();

    const step = (now: number) => {
      const dt = now - last;
      last = now;
      setFreefallHold((prev) => {
        const next = Math.min(1, prev + dt / (reduced ? 180 : FREEFALL_HOLD_DURATION_MS));
        if (next >= 1) {
          audioRef.current?.playShatter();
          setScene("shatter-finale");
          return 1;
        }
        holdRafRef.current = window.requestAnimationFrame(step);
        return next;
      });
    };
    holdRafRef.current = window.requestAnimationFrame(step);
  }, [scene, freefallStage, ensureAudio, reduced]);

  const stopFreefallHold = useCallback(() => {
    if (holdRafRef.current) window.cancelAnimationFrame(holdRafRef.current);
    holdRafRef.current = 0;
    setFreefallHold(0);
  }, []);

  const chooseRelic = useCallback(
    (id: EchoRelicId) => {
      ensureAudio();
      audioRef.current?.playRelicSelect();
      setSelectedRelic(id);
      setChannelFill(0);
      setScene("channel");
    },
    [ensureAudio],
  );

  const replay = useCallback(() => {
    clearTimers();
    audioRef.current?.setChannelIntensity(0);
    setWipeRatio(0);
    setChannelFill(0);
    setFreefallHold(0);
    setEyesPanStage("eyes");
    setFreefallStage("sip");
    setStaticWipe(false);
    setScene("liquid-wipe");
    setRunKey((n) => n + 1);
  }, [clearTimers]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (!audioRef.current) audioRef.current = createExperienceAudio();
    audioRef.current.setMuted(next);
    if (!next && !audioStarted && !reduced) {
      audioRef.current.start();
      setAudioStarted(true);
    }
  };

  // Keyboard accessibility across all 6 stages
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (event.key === "m" || event.key === "M") {
        toggleMute();
        return;
      }
      if (scene === "eyes-pedestal") {
        if (event.key === "1") chooseRelic("hairline");
        if (event.key === "2") chooseRelic("causality");
        if (event.key === "3") chooseRelic("horizon");
        return;
      }
      if (event.key === " " || event.key === "Enter") {
        if (scene === "liquid-wipe") {
          event.preventDefault();
          ensureAudio();
          setWipeRatio(1);
          setScene("silhouette");
        } else if (scene === "silhouette") {
          event.preventDefault();
          fireStaticTransition("eyes-pedestal");
        } else if (scene === "channel") {
          event.preventDefault();
          startChannelHold();
        } else if (scene === "freefall" && freefallStage === "fall") {
          event.preventDefault();
          startFreefallHold();
        }
      }
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === " " || event.key === "Enter") {
        if (scene === "channel") stopChannelHold();
        if (scene === "freefall") stopFreefallHold();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  });

  const relic = getRelic(selectedRelic);
  const meta = SCENE_META[scene];
  const activeHoldProgress =
    scene === "channel" ? channelFill : scene === "freefall" ? freefallHold : wipeRatio;

  return (
    <main
      className="exp-shell"
      data-scene={scene}
      data-relic={selectedRelic}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        setCursor((prev) => ({ ...prev, x: e.clientX, y: e.clientY, visible: true }));
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse") {
          setCursor((prev) => ({ ...prev, active: true }));
        }
      }}
      onPointerUp={() => setCursor((prev) => ({ ...prev, active: false }))}
      onPointerLeave={() => setCursor((prev) => ({ ...prev, visible: false, active: false }))}
    >
      {/* Top minimalist graphic-novel HUD */}
      <header className="exp-hud">
        <Link className="exp-corner-brand" to="/">
          NEXUS CHRONICLES
        </Link>
        <div className="exp-hud-right">
          <span className="exp-corner-tag mono">EXPERIENCE · {meta.label}</span>
          <button
            type="button"
            className="exp-hud-btn"
            onClick={toggleMute}
            aria-pressed={muted}
          >
            {muted ? "Sound Off" : "Sound On"}
          </button>
          <Link className="exp-hud-btn" to="/">
            Exit to Portal
          </Link>
        </div>
      </header>

      {/* SCENE 1 & 2: Crimson Liquid Wipe revealing Silhouette between hatched pillars */}
      {scene === "liquid-wipe" || scene === "silhouette" ? (
        <section className="exp-scene exp-scene-silhouette" aria-label="The Liquid Veil and Silhouette">
          {/* Scene 2 lives underneath Scene 1 so wiping literally uncovers it */}
          <div className="exp-pillars-backdrop" aria-hidden="true">
            <div className="exp-hatched-curtain left" />
            <div className="exp-crimson-orb">
              <img
                src={MEDIA.kuroh.src}
                alt=""
                className="exp-manga-orb-art"
              />
            </div>
            <div className="exp-hatched-curtain right" />
          </div>

          <aside className="exp-comic-box left">
            THREE REALMS. ONE FRACTURE. REALITY WAS REWRITTEN—ONLY THE SEAM REMAINS.
          </aside>

          {scene === "liquid-wipe" ? (
            <>
              <LiquidVeilCanvas
                key={runKey}
                reducedMotion={reduced}
                onProgress={setWipeRatio}
                onInteract={ensureAudio}
                onComplete={() => setScene("silhouette")}
              />
              <div className="exp-bottom-bar">
                <p className="exp-inline-prompt mono">
                  HOLD &amp; DRAG TO TEAR THE CRIMSON VEIL ({Math.round(wipeRatio * 100)}%)
                </p>
                <button
                  type="button"
                  className="exp-action-pill"
                  onClick={() => {
                    ensureAudio();
                    setWipeRatio(1);
                    setScene("silhouette");
                  }}
                >
                  Tear the Veil
                </button>
              </div>
            </>
          ) : (
            <div className="exp-bottom-bar">
              <button
                type="button"
                className="exp-action-pill"
                onClick={() => fireStaticTransition("eyes-pedestal")}
              >
                Continue
              </button>
            </div>
          )}
        </section>
      ) : null}

      {/* SCENE 3 & 4: Blinking Eyes Window -> Smooth Vertical Pan -> Three Echo Relics Pedestal */}
      {scene === "eyes-pedestal" ? (
        <section
          className={`exp-scene exp-scene-pan stage-${eyesPanStage}`}
          aria-label="Eyes and Echo Pedestal"
        >
          <div className="exp-pan-world">
            {/* Upper colonnade with blinking manga eyes window */}
            <div className="exp-pan-top">
              <div className="exp-red-pillars" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="exp-eyes-window" aria-label="Witness eyes blinking">
                <img
                  src={MEDIA.kuroh.src}
                  alt=""
                  className="exp-eyes-photo"
                />
                <span className="exp-eyes-blink-shutter" aria-hidden="true" />
              </div>
            </div>

            {/* Lower hatched floor with Kuroh in gold-ochre coat beside the stone pedestal */}
            <div className="exp-pan-bottom">
              <aside className="exp-comic-box left">
                CHOOSE AN ANCHORED ECHO. REALITY COLLECTS EVERY DEBT.
              </aside>

              <div className="exp-pedestal-stage">
                <div className="exp-cloak-portrait" aria-hidden="true">
                  <img src={MEDIA.kuroh.src} alt="" />
                </div>

                <div className="exp-pedestal-wrap">
                  <div className="exp-relic-row" role="group" aria-label="Choose an Echo relic">
                    {ECHO_RELICS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        className="exp-relic-btn"
                        style={{ "--relic-color": item.color, "--relic-glow": item.glow } as React.CSSProperties}
                        onClick={() => chooseRelic(item.id)}
                      >
                        <span className="exp-relic-vessel" aria-hidden="true">
                          <span className="exp-relic-cap" />
                          <span className="exp-relic-body" />
                        </span>
                        <span className="exp-relic-num mono">0{idx + 1}</span>
                        <strong>{item.name}</strong>
                        <span className="exp-relic-sub">
                          {item.bearer} · {item.axiom}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="exp-stone-pedestal" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* SCENE 5: Interactive Hold-to-Channel / Pouring Echo into Archive Vessel */}
      {scene === "channel" ? (
        <section
          className={channelHolding ? "exp-scene exp-scene-channel holding" : "exp-scene exp-scene-channel"}
          aria-label="Hold to channel Echo into Archive vessel"
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest("a, button.exp-hud-btn")) return;
            startChannelHold();
          }}
          onPointerUp={stopChannelHold}
          onPointerCancel={stopChannelHold}
          onPointerLeave={stopChannelHold}
        >
          <aside className="exp-comic-box left">
            {relic.bearer.toUpperCase()} · {relic.name.toUpperCase()} — {relic.caption}
          </aside>

          <div className="exp-pour-stage" aria-hidden="true">
            {/* Tilted illustrated ink hand + relic bottle */}
            <div
              className="exp-pour-hand"
              style={{
                transform: `rotate(${channelHolding ? -34 : -14}deg) translateY(${channelHolding ? 10 : 0}px)`,
              }}
            >
              <svg viewBox="0 0 360 180">
                <path
                  d="M360 40 L210 56 L176 76 L204 114 L360 116 Z"
                  fill="#f5f1e8"
                  stroke="#09090b"
                  strokeWidth="4"
                />
                {/* Relic flask */}
                <rect
                  x="76"
                  y="62"
                  width="126"
                  height="64"
                  rx="10"
                  fill={relic.color}
                  stroke="#09090b"
                  strokeWidth="4.5"
                />
                <rect x="44" y="78" width="34" height="30" fill="#f5f1e8" stroke="#09090b" strokeWidth="4" />
                <g stroke="#09090b" strokeWidth="1.6">
                  <line x1="230" y1="62" x2="218" y2="108" />
                  <line x1="254" y1="60" x2="244" y2="108" />
                  <line x1="278" y1="58" x2="268" y2="110" />
                </g>
              </svg>
            </div>

            {/* Animated flat-vector Echo liquid stream pouring down */}
            <div
              className={channelHolding ? "exp-pour-stream active" : "exp-pour-stream"}
              style={{ background: relic.color }}
            />

            {/* Stylized Archive Vessel / Chalice filling up */}
            <div className="exp-chalice-wrap">
              <svg viewBox="0 0 240 260" className="exp-chalice-svg">
                <defs>
                  <clipPath id="exp-vessel-clip">
                    <polygon points="34,26 206,26 128,154 112,154" />
                  </clipPath>
                </defs>
                {/* Rising animated vector liquid inside chalice */}
                <g clipPath="url(#exp-vessel-clip)">
                  <rect
                    x="20"
                    y={156 - channelFill * 124}
                    width="200"
                    height={channelFill * 130 + 20}
                    fill={relic.color}
                  />
                  <path
                    d={`M 20 ${156 - channelFill * 124} Q 75 ${146 - channelFill * 124} 120 ${156 - channelFill * 124} T 220 ${156 - channelFill * 124} L 220 170 L 20 170 Z`}
                    fill={relic.color}
                  />
                </g>
                {/* Ink-drawn chalice outline */}
                <polygon
                  points="32,24 208,24 128,156 112,156"
                  fill="none"
                  stroke="#09090b"
                  strokeWidth="5"
                />
                <line x1="120" y1="156" x2="120" y2="236" stroke="#09090b" strokeWidth="6" />
                <line x1="68" y1="238" x2="172" y2="238" stroke="#09090b" strokeWidth="6" />
              </svg>
              <div className="exp-hatched-plinth" />
            </div>
          </div>

          <div className="exp-bottom-bar">
            <p className="exp-inline-prompt mono">
              HOLD TO CHANNEL ECHO · {Math.round(channelFill * 100)}%
            </p>
            <button
              type="button"
              className="exp-action-pill"
              onPointerDown={(e) => {
                e.stopPropagation();
                startChannelHold();
              }}
              onPointerUp={(e) => {
                e.stopPropagation();
                stopChannelHold();
              }}
              onClick={() => {
                if (reduced) {
                  setChannelFill(1);
                  setScene("freefall");
                }
              }}
            >
              Hold to Seal ({Math.round(channelFill * 100)}%)
            </button>
          </div>
        </section>
      ) : null}

      {/* SCENE 6: The Claim & Dynamic Mid-Air Freefall (HOLD to Shatter) */}
      {scene === "freefall" ? (
        <section
          className={`exp-scene exp-scene-freefall phase-${freefallStage}`}
          aria-label="Narrative Debt and Freefall"
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest("a, button.exp-hud-btn")) return;
            startFreefallHold();
          }}
          onPointerUp={stopFreefallHold}
          onPointerCancel={stopFreefallHold}
          onPointerLeave={stopFreefallHold}
        >
          {freefallStage === "sip" || freefallStage === "swish" ? (
            <div className="exp-claim-panel">
              <div className="exp-hatched-pillar-left" aria-hidden="true" />
              <svg className="exp-sip-figure" viewBox="0 0 300 420" aria-hidden="true">
                <path
                  d="M150 62 C132 62 120 76 122 96 C124 114 136 124 150 124 C164 124 176 114 178 96 C180 76 168 62 150 62 Z"
                  fill="#09090b"
                />
                <path
                  d="M96 132 L204 132 L248 416 L54 416 Z"
                  fill="#e8b95a"
                  stroke="#09090b"
                  strokeWidth="5"
                />
                {/* Raised glowing vessel */}
                <polygon
                  points="178,76 226,76 206,112 198,112"
                  fill={relic.color}
                  stroke="#09090b"
                  strokeWidth="4"
                />
              </svg>
              {freefallStage === "swish" ? <div className="exp-sketch-swish" aria-hidden="true" /> : null}
            </div>
          ) : (
            <div
              className="exp-fall-panel"
              style={{
                transform:
                  freefallHold > 0 && !reduced
                    ? `scale(${1 + freefallHold * 0.06}) translate(${Math.sin(freefallHold * 55) * 4}px, ${Math.cos(freefallHold * 48) * 3}px)`
                    : undefined,
              }}
            >
              <div className="exp-speedlines" aria-hidden="true" />
              <aside className="exp-comic-box right">
                EVERY AXIOM COLLECTS ITS DEBT. HOLD TO SHATTER THE OFFICIAL EDITION.
              </aside>
              <div className="exp-fall-art-wrap" aria-hidden="true">
                <span
                  className="exp-fall-shard s1"
                  style={{ background: relic.color }}
                />
                <span className="exp-fall-shard s2" />
                <span
                  className="exp-fall-shard s3"
                  style={{ background: relic.color }}
                />
                <div className="exp-fall-frame">
                  <img src={MEDIA.kuroh.src} alt="" />
                </div>
              </div>
              <div className="exp-bottom-bar dark-on-light">
                <p className="exp-inline-prompt mono">
                  HOLD TO SHATTER · {Math.round(freefallHold * 100)}%
                </p>
                <button
                  type="button"
                  className="exp-action-pill"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    startFreefallHold();
                  }}
                  onPointerUp={(e) => {
                    e.stopPropagation();
                    stopFreefallHold();
                  }}
                  onClick={() => {
                    if (reduced) {
                      audioRef.current?.playShatter();
                      setScene("shatter-finale");
                    }
                  }}
                >
                  Hold to Shatter
                </button>
              </div>
            </div>
          )}
        </section>
      ) : null}

      {/* SCENE 7: Shatter & Monumental Fractured Serif Title Finale */}
      {scene === "shatter-finale" ? (
        <section className="exp-scene exp-scene-finale" aria-label="The Nexus Chronicles Experience Finale">
          <ShatterCanvas reducedMotion={reduced} />

          <div className="exp-finale-stage">
            <div className="exp-finale-title-wrap">
              <p className="exp-finale-kicker mono">THE OFFICIAL INTERACTIVE EDITION</p>
              <h1 className="exp-finale-title" aria-label="The Nexus Chronicles Experience">
                <span className="exp-word">THE</span>{" "}
                <span className="exp-word">
                  <span className="exp-fractured-glyph">N</span>EXUS
                </span>{" "}
                <span className="exp-word">
                  <span className="exp-fractured-glyph alt">C</span>HRONICLES
                </span>{" "}
                <span className="exp-finale-sub">EXPERIENCE</span>
              </h1>
            </div>

            <div className="exp-doorway-scene" aria-hidden="true">
              <div className="exp-door-pillar left" />
              <div className="exp-dark-doorway">
                <svg viewBox="0 0 180 240" className="exp-walker-svg">
                  <circle cx="90" cy="76" r="14" fill="#09090b" />
                  <path
                    d="M68 96 L112 96 L128 228 L52 228 Z"
                    fill="#e8b95a"
                    stroke="#09090b"
                    strokeWidth="3.5"
                  />
                </svg>
              </div>
              <div className="exp-door-pillar right" />
            </div>

            <div className="exp-finale-actions">
              <Link className="button primary btn-trace" to="/">
                Enter the Portal
              </Link>
              <Link className="button ghost exp-light-ghost" to="/chapter-0">
                Read Chapter 0
              </Link>
              <button type="button" className="button ghost exp-light-ghost" onClick={replay}>
                Replay Experience
              </button>
            </div>
            <SupportNote tone="experience" />
          </div>
        </section>
      ) : null}

      {/* Minimalist scene progress dots */}
      <nav className="exp-progress-dots" aria-label="Experience scenes">
        {SCENE_ORDER.map((id, i) => (
          <button
            key={id}
            type="button"
            className={id === scene ? "exp-dot active" : "exp-dot"}
            aria-label={`Jump to ${SCENE_META[id].label}`}
            aria-current={id === scene ? "step" : undefined}
            onClick={() => {
              ensureAudio();
              clearTimers();
              setScene(id);
            }}
          >
            <span className="mono">0{i + 1}</span>
          </button>
        ))}
      </nav>

      {/* Custom white circular interactive cursor (desktop mouse devices) */}
      {cursor.visible ? (
        <div
          className={cursor.active ? "exp-cursor active" : "exp-cursor"}
          style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}
          aria-hidden="true"
        >
          <svg className="exp-cursor-ring" viewBox="0 0 88 88">
            <circle cx="44" cy="44" r="40" className="exp-cursor-track" />
            <circle
              cx="44"
              cy="44"
              r="40"
              className="exp-cursor-fill"
              style={{
                strokeDashoffset: String(251.3 * (1 - Math.max(0, Math.min(1, activeHoldProgress)))),
              }}
            />
          </svg>
          <span>{meta.cursorPrompt}</span>
        </div>
      ) : null}

      <StaticInkWipe active={staticWipe} reducedMotion={reduced} />

      <p className="sr-only" aria-live="polite">
        {meta.label}: {meta.hint}
      </p>
    </main>
  );
}

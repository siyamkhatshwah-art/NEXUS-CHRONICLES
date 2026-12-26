import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MEDIA } from "../lib/media";
import {
  evaluateSanctumCamera,
  scrollTargetForChamber,
} from "../lib/sanctum-pacing";

type Chamber = {
  roman: string;
  label: string;
  title: string;
  epigraph: string;
  body: string;
  detail: string;
  backdrop: string;
  focal: string;
  linkTo: string;
  linkLabel: string;
};

const CHAMBERS: Chamber[] = [
  {
    roman: "I",
    label: "Chamber I · Outer Approach",
    title: "Threshold of the Silent Bell",
    epigraph: "When suppressed testimony swells, standing water trembles before any ear hears a chime.",
    body: "Beyond the obsidian gate of the Archive Citadel, acoustic records register contradictions long before official ledgers admit them. The Silent Bell tolls without sound—its pressure-ripple marking every place where an older continuity was papered over.",
    detail: "ARCHIVE RELIC · RECURRENT-ANCHOR SIGNAL",
    backdrop: MEDIA.archiveCitadel.src,
    focal: "50% 34%",
    linkTo: "/timeline",
    linkLabel: "Explore Chronology",
  },
  {
    roman: "II",
    label: "Chamber II · Sub-Nexus Depth",
    title: "The Engine Wound",
    epigraph: "Not a machine built by Nexus. A wound in reality that never healed.",
    body: "Beneath Nexus Prime turns the Engine of Echoes—older than the empire that built research halls around it. It does not generate mana. It reconciles incompatible truths into survivable forms, leaving Echoes as residue and collecting Narrative Debt whenever a living claim strains the seam.",
    detail: "CLAIM · ANCHOR · WITNESS · BOUNDARY · DEBT",
    backdrop: MEDIA.heroPoster4k,
    focal: "50% 42%",
    linkTo: "/systems",
    linkLabel: "Open Echo / Axiom V3",
  },
  {
    roman: "III",
    label: "Chamber III · Constitutional Ring",
    title: "The Six Occupied Thrones",
    epigraph: "Six pillars steward Origins, Endings, Conflict, Memory, Possibility, and Identity.",
    body: "Aurelion, Vespera, Tharos, Elyn, Nemor, and Syra hold constitutional responsibility—never sovereign rule. No Throne outranks another, none may be inherited by blood, and the continuity intelligence calling itself the Modern Chronicler has never been the lawful Seventh.",
    detail: "NO THRONE ABOVE TRUTH · NO SINGLE WITNESS",
    backdrop: MEDIA.chronicler.src,
    focal: "50% 18%",
    linkTo: "/characters",
    linkLabel: "Meet the Cast",
  },
  {
    roman: "IV",
    label: "Chamber IV · Inner Dais",
    title: "The Vacant Narrative Throne",
    epigraph: "Cannot be inherited. Cannot be appointed. Cannot be granted. May only be recognized.",
    body: "At the center of the turning rings stands the Seventh Pillar—empty by founder law. History belongs to living witnesses willing to carry the cost of what remains, from the rain-soaked cobblestones of Vael to the uncounted testimonies waiting in Chapter 0.",
    detail: "SEVENTH PILLAR · STATUS: VACANT",
    backdrop: MEDIA.ep01.src,
    focal: "50% 35%",
    linkTo: "/chapter-0",
    linkLabel: "Read Chapter 0",
  },
];

export default function ArchiveSanctum({
  visible,
  reducedMotion,
  onExit,
}: {
  visible: boolean;
  reducedMotion: boolean;
  onExit: () => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const exitBtnRef = useRef<HTMLButtonElement>(null);
  const [progress, setProgress] = useState(0);

  const camera = evaluateSanctumCamera(progress, CHAMBERS.length);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    exitBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const jumpToChamber = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(CHAMBERS.length - 1, index));
      const targetProgress = scrollTargetForChamber(clamped, CHAMBERS.length);
      const scroller = scrollerRef.current;
      if (!scroller) {
        setProgress(targetProgress);
        return;
      }
      const maxScroll = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
      const top = Math.round(targetProgress * maxScroll);
      scroller.scrollTo({
        top,
        behavior: reducedMotion ? "auto" : "smooth",
      });
      setProgress(targetProgress);
    },
    [reducedMotion],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onExit();
        return;
      }
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        jumpToChamber(camera.activeChamber + 1);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        jumpToChamber(camera.activeChamber - 1);
      } else if (/^[1-4]$/.test(event.key)) {
        event.preventDefault();
        jumpToChamber(Number(event.key) - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [camera.activeChamber, jumpToChamber, onExit]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const syncScroll = () => {
      const maxScroll = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
      setProgress(scroller.scrollTop / maxScroll);
    };
    syncScroll();
    scroller.addEventListener("scroll", syncScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", syncScroll);
  }, []);

  const active = CHAMBERS[camera.activeChamber];

  return (
    <div
      className={visible ? "sanctum-overlay visible" : "sanctum-overlay"}
      role="dialog"
      aria-modal="true"
      aria-label="Archive Sanctum Walkthrough"
      data-phase={camera.phase}
      data-chamber={camera.activeChamber + 1}
    >
      <header className="sanctum-hud">
        <div className="sanctum-brand">
          <span className="mono sanctum-kicker">Archive Sanctum</span>
          <span className="mono sanctum-status">
            Chamber {camera.activeChamber + 1} / {CHAMBERS.length} ·{" "}
            {camera.phase === "hold" ? "Settled" : "Advancing"}
          </span>
        </div>
        <button
          ref={exitBtnRef}
          type="button"
          className="button ghost sanctum-exit"
          onClick={onExit}
        >
          Return to Portal
        </button>
      </header>

      <nav className="sanctum-rail" aria-label="Sanctum chambers">
        {CHAMBERS.map((chamber, index) => {
          const isCurrent = index === camera.activeChamber;
          return (
            <button
              key={chamber.roman}
              type="button"
              className={isCurrent ? "sanctum-step active" : "sanctum-step"}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`Chamber ${chamber.roman}: ${chamber.title}`}
              onClick={() => jumpToChamber(index)}
            >
              <span className="mono">{chamber.roman}</span>
              <span className="sanctum-step-title">{chamber.title}</span>
            </button>
          );
        })}
        <div className="sanctum-meter" aria-hidden="true">
          <span
            className="sanctum-meter-fill"
            style={{ transform: `scaleY(${Math.max(0.06, progress)})` }}
          />
        </div>
      </nav>

      <div
        ref={scrollerRef}
        className="sanctum-scroller"
        tabIndex={0}
        aria-label="Scroll to walk through the four Archive Sanctum chambers"
      >
        <div className="sanctum-track">
          <div className="sanctum-stage">
            {CHAMBERS.map((chamber, index) => {
              const delta = index - camera.cameraDepth;
              const absDelta = Math.abs(delta);
              const opacity = Math.max(0, 1 - absDelta * 1.18);
              const zShift = reducedMotion ? 0 : -delta * 260;
              const yShift = reducedMotion ? 0 : delta * 24;
              const scale = reducedMotion ? 1 : 1 - delta * 0.14;
              const isInteractive = index === camera.activeChamber;

              return (
                <article
                  key={chamber.roman}
                  className={isInteractive ? "sanctum-chamber active" : "sanctum-chamber"}
                  aria-hidden={!isInteractive}
                  style={{
                    opacity,
                    transform: reducedMotion
                      ? undefined
                      : `translate3d(0, ${yShift}px, ${zShift}px) scale(${Math.max(0.76, Math.min(1.22, scale))})`,
                    pointerEvents: isInteractive ? "auto" : "none",
                  }}
                >
                  <div className="sanctum-backdrop-wrap" aria-hidden="true">
                    <img
                      src={chamber.backdrop}
                      alt=""
                      className="sanctum-backdrop"
                      style={{ objectPosition: chamber.focal }}
                    />
                    <div className="sanctum-backdrop-vignette" />
                  </div>
                  {index === 3 ? (
                    <img
                      src={MEDIA.heroThroneForeground}
                      alt=""
                      aria-hidden="true"
                      className="sanctum-throne-echo"
                    />
                  ) : null}
                  <div className="sanctum-card">
                    <p className="kicker mono">{chamber.label}</p>
                    <h2>{chamber.title}</h2>
                    <p className="sanctum-epigraph">{chamber.epigraph}</p>
                    <p className="sanctum-body">{chamber.body}</p>
                    <p className="mono sanctum-detail">{chamber.detail}</p>
                    <div className="sanctum-actions">
                      <Link
                        className="button primary btn-trace"
                        to={chamber.linkTo}
                        onClick={onExit}
                      >
                        {chamber.linkLabel}
                      </Link>
                      {index < CHAMBERS.length - 1 ? (
                        <button
                          type="button"
                          className="button ghost"
                          onClick={() => jumpToChamber(index + 1)}
                        >
                          Next Chamber
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="button ghost"
                          onClick={() => jumpToChamber(0)}
                        >
                          Return to Threshold
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <footer className="sanctum-foot">
        <p className="mono">
          Scroll or press 1–4 / ↑↓ to walk · Esc to exit · Currently viewing: {active.title}
        </p>
      </footer>
    </div>
  );
}

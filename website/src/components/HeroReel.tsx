import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LENS_COPY } from "../lib/lens-copy";
import { MEDIA } from "../lib/media";
import { useLens } from "./lens-context";
import { TrailerModal } from "./TrailerModal";

const ArchiveSanctum = lazy(() => import("./ArchiveSanctum"));

const ZOOM_DURATION_MS = 1200;

type SanctumPhase = "idle" | "zooming" | "entering" | "open";

export function HeroReel() {
  const heroRef = useRef<HTMLElement>(null);
  const hotspotRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timersRef = useRef<number[]>([]);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [parallax, setParallax] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [phase, setPhase] = useState<SanctumPhase>("idle");
  const [zoomOrigin, setZoomOrigin] = useState("50% 49%");
  const { lens } = useLens();

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (reducedMotion) {
      video.pause();
      setPlaying(false);
      return;
    }
    const play = video.play();
    if (play) {
      play.then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setParallax(0);
      return;
    }
    const onScroll = () => setParallax(Math.min(window.scrollY, 420) * 0.14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || phase !== "idle" || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const onPointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const enterSanctum = () => {
    if (phase !== "idle") return;
    clearTimers();

    if (reducedMotion) {
      setPhase("open");
      return;
    }

    const hero = heroRef.current;
    const hotspot = hotspotRef.current;
    if (hero && hotspot) {
      const heroBox = hero.getBoundingClientRect();
      const spotBox = hotspot.getBoundingClientRect();
      const ox = ((spotBox.left + spotBox.width / 2 - heroBox.left) / heroBox.width) * 100;
      const oy = ((spotBox.top + spotBox.height / 2 - heroBox.top) / heroBox.height) * 100;
      setZoomOrigin(`${ox.toFixed(2)}% ${oy.toFixed(2)}%`);
    }

    setPointer({ x: 0, y: 0 });
    setPhase("zooming");

    const crossfadeTimer = window.setTimeout(() => {
      setPhase("entering");
      const openTimer = window.setTimeout(() => {
        setPhase("open");
      }, 30);
      timersRef.current.push(openTimer);
    }, ZOOM_DURATION_MS);
    timersRef.current.push(crossfadeTimer);
  };

  const exitSanctum = useCallback(() => {
    clearTimers();
    setPhase("idle");
    window.setTimeout(() => hotspotRef.current?.focus(), 60);
  }, [clearTimers]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(() => setPlaying(true));
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().then(() => setPlaying(true));
    }
  };

  const isZooming = phase === "zooming" || phase === "entering" || phase === "open";
  const sanctumMounted = phase === "entering" || phase === "open";

  const bgTransform = reducedMotion
    ? undefined
    : `translate3d(${(-pointer.x * 10).toFixed(1)}px, ${(parallax - pointer.y * 7).toFixed(1)}px, 0) scale(1.06)`;
  const titleTransform = reducedMotion
    ? undefined
    : `translate3d(${(pointer.x * 7).toFixed(1)}px, ${(parallax * 0.35 + pointer.y * 5).toFixed(1)}px, 0)`;
  const fgTransform = reducedMotion
    ? undefined
    : `translate3d(${(pointer.x * 16).toFixed(1)}px, ${(-parallax * 0.25 + pointer.y * 10).toFixed(1)}px, 0) scale(1.06)`;

  return (
    <section
      ref={heroRef}
      className={isZooming ? "hero-reel is-zooming" : "hero-reel"}
      aria-label="Cinematic hero"
      data-sanctum-phase={phase}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div
        className={isZooming ? "hero-stage zooming" : "hero-stage"}
        style={{ transformOrigin: zoomOrigin }}
      >
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          poster={MEDIA.heroPoster4k}
          preload="metadata"
          style={bgTransform ? { transform: bgTransform } : undefined}
        >
          <source src={MEDIA.heroReelAudio} type="video/mp4" />
        </video>

        <div className="hero-title-stage" style={titleTransform ? { transform: titleTransform } : undefined}>
          <p className="hero-lockup">NEXUS CHRONICLES</p>
          <span className="hero-mirror-seam" aria-hidden="true" />
          <p className="hero-lockup-reflection" aria-hidden="true">
            NEXUS CHRONICLES
          </p>
        </div>

        <img
          className="hero-foreground-cutout"
          src={MEDIA.heroThroneForeground}
          alt=""
          aria-hidden="true"
          style={fgTransform ? { transform: fgTransform } : undefined}
        />

        <div className="hero-vignette" />
        <div className="hero-scrim" />
      </div>

      <button
        ref={hotspotRef}
        type="button"
        className="hero-hotspot"
        onClick={enterSanctum}
        aria-label="Approach the Throne — Enter the Archive Sanctum"
        disabled={phase !== "idle"}
      >
        <span className="hero-hotspot-ring outer" aria-hidden="true" />
        <span className="hero-hotspot-ring inner" aria-hidden="true" />
        <span className="hero-hotspot-core" aria-hidden="true" />
        <span className="hero-hotspot-label mono">Approach the Throne</span>
      </button>

      <div className="hero-copy hero-enter">
        <h1>If reality can be rewritten, who has the right to decide which version survives?</h1>
        <p className="lede">{LENS_COPY.hero[lens]}</p>
        <div className="hero-actions">
          <button
            type="button"
            className="button primary btn-trace"
            onClick={() => setTrailerOpen(true)}
          >
            Watch Trailer
          </button>
          <Link className="button ghost" to="/chapter-0">
            Read Chapter 0
          </Link>
          <Link className="button ghost experience-launch" to="/experience">
            Interactive Experience
          </Link>
          <Link className="button ghost overture-launch" to="/overture">
            Launch Interactive Overture
          </Link>
        </div>
      </div>

      <div className="hero-controls">
        <button
          type="button"
          className="reel-toggle"
          onClick={toggleSound}
          aria-pressed={!muted}
        >
          <span className={muted ? "eq" : "eq live"} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {muted ? "Enable Sound" : "Mute"}
        </button>
        <button
          type="button"
          className="reel-toggle"
          onClick={toggle}
          aria-pressed={playing}
        >
          {playing ? "Pause reel" : "Play reel"}
        </button>
      </div>

      {trailerOpen ? (
        <TrailerModal
          src={MEDIA.heroReelAudio}
          poster={MEDIA.heroPoster4k}
          title="Nexus Chronicles trailer"
          onClose={() => setTrailerOpen(false)}
        />
      ) : null}

      {sanctumMounted ? (
        <Suspense fallback={null}>
          <ArchiveSanctum
            visible={phase === "open"}
            reducedMotion={reducedMotion}
            onExit={exitSanctum}
          />
        </Suspense>
      ) : null}
    </section>
  );
}

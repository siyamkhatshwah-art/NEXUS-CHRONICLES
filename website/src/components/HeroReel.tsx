import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LENS_COPY } from "../lib/lens-copy";
import { MEDIA } from "../lib/media";
import { useLens } from "./lens-context";
import { TrailerModal } from "./TrailerModal";

export function HeroReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [parallax, setParallax] = useState(0);
  const { lens } = useLens();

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
    const onScroll = () => setParallax(Math.min(window.scrollY, 420) * 0.16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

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

  return (
    <section className="hero-reel" aria-label="Cinematic hero">
      <video
        ref={videoRef}
        className="hero-video"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        poster={MEDIA.heroPoster4k}
        preload="metadata"
        style={
          reducedMotion
            ? undefined
            : { transform: `translateY(${parallax}px) scale(1.06)` }
        }
      >
        <source src={MEDIA.heroReelAudio} type="video/mp4" />
      </video>
      <div className="hero-vignette" />
      <div className="hero-scrim" />
      <div className="hero-copy hero-enter">
        <p className="hero-lockup">NEXUS CHRONICLES</p>
        <h1>If reality can be rewritten, who has the right to decide which version survives?</h1>
        <p className="lede">
          {LENS_COPY.hero[lens]}
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="button primary"
            onClick={() => setTrailerOpen(true)}
          >
            Watch Trailer
          </button>
          <Link className="button ghost" to="/chapter-0">
            Read Chapter 0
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
    </section>
  );
}

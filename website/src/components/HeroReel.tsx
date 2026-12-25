import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MEDIA } from "../lib/media";
import { TrailerModal } from "./TrailerModal";

export function HeroReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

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
        poster={MEDIA.heroPosterJpg}
        preload="metadata"
      >
        <source src={MEDIA.heroReelAudio} type="video/mp4" />
      </video>
      <div className="hero-vignette" />
      <div className="hero-copy hero-enter">
        <p className="kicker mono">Nexus Chronicles · Continuity Archive</p>
        <h1>If reality can be rewritten, who has the right to decide which version survives?</h1>
        <p className="lede">
          A cinematic franchise portal. Lore is indexed from repository Markdown.
          The Engine of Echoes turns. The Narrative Throne remains vacant.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="button primary"
            onClick={() => setTrailerOpen(true)}
          >
            Watch Trailer
          </button>
          <Link className="button ghost" to="/story/s3-ep01">
            Watch the premiere dossier
          </Link>
          <Link className="button ghost" to="/archive">
            Enter the archive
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
          poster={MEDIA.heroPosterJpg}
          title="Nexus Chronicles trailer"
          onClose={() => setTrailerOpen(false)}
        />
      ) : null}
    </section>
  );
}

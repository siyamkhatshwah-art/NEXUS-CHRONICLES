import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MEDIA } from "../lib/media";

export function HeroReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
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
        <source src={MEDIA.heroLoop} type="video/mp4" />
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
          <Link className="button primary" to="/story/s3-ep01">
            Watch the premiere dossier
          </Link>
          <Link className="button ghost" to="/archive">
            Enter the archive
          </Link>
        </div>
      </div>
      <button
        type="button"
        className="reel-toggle"
        onClick={toggle}
        aria-pressed={playing}
      >
        {playing ? "Pause reel" : "Play reel"}
      </button>
    </section>
  );
}

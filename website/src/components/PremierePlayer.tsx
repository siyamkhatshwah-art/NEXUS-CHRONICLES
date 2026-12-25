import { useRef, useState } from "react";
import { MEDIA } from "../lib/media";

export function PremierePlayer({
  src = MEDIA.premiereTeaser,
  poster = MEDIA.ep01.src,
  playLabel = "Play premiere trailer",
}: {
  src?: string;
  poster?: string;
  playLabel?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setMuted(false);
    void video.play().then(() => setStarted(true)).catch(() => setStarted(true));
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const fullscreen = () => {
    const video = videoRef.current;
    if (!video?.requestFullscreen) return;
    void video.requestFullscreen();
  };

  return (
    <div className="premiere-player">
      <video
        ref={videoRef}
        className="premiere-video"
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        onPlay={() => setStarted(true)}
        onClick={() => {
          const video = videoRef.current;
          if (!video) return;
          if (video.paused) play();
          else video.pause();
        }}
      />
      {!started ? (
        <button type="button" className="premiere-play" onClick={play} aria-label={playLabel}>
          <span aria-hidden="true" />
        </button>
      ) : null}
      {started ? (
        <div className="premiere-controls">
          <button type="button" onClick={toggleMute}>
            {muted ? "Unmute trailer" : "Mute trailer"}
          </button>
          <button type="button" onClick={fullscreen}>
            Fullscreen trailer
          </button>
        </div>
      ) : null}
    </div>
  );
}

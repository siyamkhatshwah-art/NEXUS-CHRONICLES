import { useEffect, useRef } from "react";

export function TrailerModal({
  src,
  poster,
  title,
  onClose,
}: {
  src: string;
  poster: string;
  title: string;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    void video.play().catch(() => undefined);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="trailer-modal"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="trailer-panel" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="lightbox-close" onClick={onClose}>
          Close trailer
        </button>
        <video
          ref={videoRef}
          className="trailer-video"
          src={src}
          poster={poster}
          controls
          playsInline
          autoPlay
        />
      </div>
    </div>
  );
}

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { GALLERY, type MediaAsset } from "../lib/media";
import { LightboxContext } from "./lightbox-context";

function galleryIndex(asset: MediaAsset): number {
  const index = GALLERY.findIndex((item) => item.id === asset.id);
  return index >= 0 ? index : 0;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [asset, setAsset] = useState<MediaAsset | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const open = useCallback((next: MediaAsset) => {
    setZoomed(false);
    setAsset(next);
  }, []);
  const close = useCallback(() => {
    setZoomed(false);
    setAsset(null);
  }, []);
  const step = useCallback((delta: number) => {
    setAsset((current) => {
      if (!current) return current;
      const index = galleryIndex(current);
      setZoomed(false);
      return GALLERY[(index + delta + GALLERY.length) % GALLERY.length];
    });
  }, []);

  useEffect(() => {
    if (!asset) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [asset, close, step]);

  const value = useMemo(() => ({ open }), [open]);
  const index = asset ? galleryIndex(asset) : 0;

  return (
    <LightboxContext.Provider value={value}>
      {children}
      {asset ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={asset.title}
          onClick={close}
        >
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            aria-label="Previous artwork"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
          >
            Prev
          </button>
          <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={close}>
              Close
            </button>
            <img
              key={asset.id}
              className={zoomed ? "zoomed" : ""}
              src={asset.src}
              alt={asset.title}
            />
            <div className="lightbox-meta" key={`${asset.id}-meta`}>
              <p className="kicker mono">
                {index + 1} / {GALLERY.length}
              </p>
              <h2>{asset.title}</h2>
              <p>{asset.caption}</p>
              <button type="button" className="chip" onClick={() => setZoomed((value) => !value)}>
                {zoomed ? "Fit artwork" : "Zoom artwork"}
              </button>
            </div>
          </div>
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            aria-label="Next artwork"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
          >
            Next
          </button>
        </div>
      ) : null}
    </LightboxContext.Provider>
  );
}

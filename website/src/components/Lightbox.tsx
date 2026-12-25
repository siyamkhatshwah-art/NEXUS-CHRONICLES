import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { MediaAsset } from "../lib/media";
import { LightboxContext } from "./lightbox-context";

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [asset, setAsset] = useState<MediaAsset | null>(null);

  const open = useCallback((next: MediaAsset) => setAsset(next), []);
  const close = useCallback(() => setAsset(null), []);

  useEffect(() => {
    if (!asset) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [asset, close]);

  const value = useMemo(() => ({ open }), [open]);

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
          <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={close}>
              Close
            </button>
            <img src={asset.src} alt={asset.title} />
            <div className="lightbox-meta">
              <p className="kicker mono">{asset.canonId}</p>
              <h2>{asset.title}</h2>
              <p>{asset.caption}</p>
            </div>
          </div>
        </div>
      ) : null}
    </LightboxContext.Provider>
  );
}

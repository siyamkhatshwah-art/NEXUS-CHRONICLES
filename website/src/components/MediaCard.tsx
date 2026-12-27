import type { MediaAsset } from "../lib/media";
import { useTilt } from "../hooks/useTilt";
import { useLightbox } from "./lightbox-context";

export function MediaCard({
  asset,
  featured = false,
}: {
  asset: MediaAsset;
  featured?: boolean;
}) {
  const { open } = useLightbox();
  const tilt = useTilt<HTMLButtonElement>();
  return (
    <button
      type="button"
      className={featured ? "media-card featured tilt-card" : "media-card tilt-card"}
      onClick={() => open(asset)}
      {...tilt}
    >
      <img src={asset.src} alt={asset.title} loading={featured ? "eager" : "lazy"} />
      <span className="media-card-meta">
        <strong>{asset.title}</strong>
      </span>
    </button>
  );
}

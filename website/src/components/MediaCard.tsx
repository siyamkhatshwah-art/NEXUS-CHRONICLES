import type { MediaAsset } from "../lib/media";
import { useLightbox } from "./lightbox-context";

export function MediaCard({
  asset,
  featured = false,
}: {
  asset: MediaAsset;
  featured?: boolean;
}) {
  const { open } = useLightbox();
  return (
    <button
      type="button"
      className={featured ? "media-card featured" : "media-card"}
      onClick={() => open(asset)}
    >
      <img src={asset.src} alt={asset.title} />
      <span className="media-card-meta">
        <span className="mono">{asset.canonId}</span>
        <strong>{asset.title}</strong>
      </span>
    </button>
  );
}

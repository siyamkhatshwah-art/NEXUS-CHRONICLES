import { Link, useSearchParams } from "react-router-dom";
import { MarkdownBody } from "../components/MarkdownBody";
import { MediaCard } from "../components/MediaCard";
import { SlidingPills } from "../components/SlidingPills";
import { StatusBadge } from "../components/StatusBadge";
import { getDoc } from "../lib/lore";
import { MEDIA } from "../lib/media";

const EP01_DOCS = [
  ["story-s3-ep01-treatment-001", "Treatment"],
  ["story-s3-ep01-scene-outline-001", "Scene outline"],
  ["story-s3-ep01-screenplay-001", "Screenplay"],
  ["story-s3-ep01-audit-001", "Audit log"],
] as const;

export function EpisodePage() {
  const [params, setParams] = useSearchParams();
  const index = getDoc("story-s3-ep01-index-001");
  const selectedId = params.get("doc") ?? "story-s3-ep01-treatment-001";
  const selected = getDoc(selectedId) ?? getDoc("story-s3-ep01-treatment-001");

  if (!index || !selected) {
    return (
      <div className="page">
        <h1>Episode package not found</h1>
        <Link to="/story">Return to season explorer</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="detail-hero">
        <MediaCard asset={MEDIA.ep01} featured />
      </div>
      <p className="kicker mono">Season 3 · Episode 1</p>
      <StatusBadge status={index.status} />
      <h1>The Facts of You</h1>
      <p>
        Pre-ZIP Integration draft. Pending reconciliation with the Season 2/3 ZIP
        packages.
      </p>
      <SlidingPills
        className="tab-row"
        activeKey={selected.id}
      >
        <div role="tablist" aria-label="Episode 1 package documents" className="tab-row-inner">
          {EP01_DOCS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected.id === id}
              className={selected.id === id ? "chip active" : "chip"}
              onClick={() => setParams({ doc: id })}
            >
              {label}
            </button>
          ))}
        </div>
      </SlidingPills>
      <article className="paper tab-stage" key={selected.id}>
        <StatusBadge status={selected.status} />
        <p className="mono">{selected.path}</p>
        <MarkdownBody source={selected.body} skipTitle />
      </article>
      <p>
        <Link to="/story">Back to seasons</Link>
      </p>
    </div>
  );
}

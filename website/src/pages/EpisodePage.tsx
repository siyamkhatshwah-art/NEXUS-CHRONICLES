import { Link, useSearchParams } from "react-router-dom";
import { MarkdownBody } from "../components/MarkdownBody";
import { MediaCard } from "../components/MediaCard";
import { SlidingPills } from "../components/SlidingPills";
import { SupportNote } from "../components/SupportNote";
import { getDoc } from "../lib/lore";
import { toFanMarkdown } from "../lib/fan-copy";
import { MEDIA } from "../lib/media";

const EP01_DOCS = [
  ["story-s3-ep01-treatment-001", "Treatment"],
  ["story-s3-ep01-scene-outline-001", "Scene outline"],
  ["story-s3-ep01-screenplay-001", "Screenplay"],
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
      <h1>The Facts of You</h1>
      <p>
        When only the facts survive, what makes a life or a bond still real?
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
        <MarkdownBody source={toFanMarkdown(selected.body)} skipTitle fan />
      </article>
      <p>
        <Link to="/story">Back to seasons</Link>
      </p>
      <SupportNote />
    </div>
  );
}

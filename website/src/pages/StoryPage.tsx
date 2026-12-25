import { MarkdownBody } from "../components/MarkdownBody";
import { StatusBadge } from "../components/StatusBadge";
import { getDoc } from "../lib/lore";

export function StoryPage() {
  const s1 = getDoc("story-s1-index-001");
  const s1outline = getDoc("story-s1-outline-001");
  const s1guide = getDoc("story-s1-episode-guide-001");
  const s2 = getDoc("story-s2-index-001");
  const s3 = getDoc("story-season-3-index-001");
  const s3eps = getDoc("story-s3-episode-index-001");

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Story and season explorer</p>
        <h1>Seasons 1–3</h1>
      </header>
      {[s1, s1outline, s1guide, s2, s3, s3eps].map((doc) =>
        doc ? (
          <article key={doc.id} className="paper">
            <StatusBadge status={doc.status} />
            <h2>{doc.title}</h2>
            <MarkdownBody source={doc.body} skipTitle />
          </article>
        ) : null,
      )}
    </div>
  );
}

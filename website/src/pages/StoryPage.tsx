import { Link } from "react-router-dom";
import { MarkdownBody } from "../components/MarkdownBody";
import { MediaCard } from "../components/MediaCard";
import { Reveal } from "../components/Reveal";
import { StatusBadge } from "../components/StatusBadge";
import { getDoc } from "../lib/lore";
import { MEDIA } from "../lib/media";

const EP01_DOCS = [
  ["story-s3-ep01-treatment-001", "Treatment"],
  ["story-s3-ep01-scene-outline-001", "Scene outline"],
  ["story-s3-ep01-screenplay-001", "Screenplay"],
  ["story-s3-ep01-audit-001", "Audit log"],
] as const;

export function StoryPage() {
  const s1 = getDoc("story-s1-index-001");
  const s1outline = getDoc("story-s1-outline-001");
  const s1guide = getDoc("story-s1-episode-guide-001");
  const s2 = getDoc("story-s2-index-001");
  const s3 = getDoc("story-season-3-index-001");
  const s3eps = getDoc("story-s3-episode-index-001");
  const ep01 = getDoc("story-s3-ep01-index-001");
  const ep01Docs = EP01_DOCS.map(([id, label]) => {
    const doc = getDoc(id);
    return doc ? { doc, label } : undefined;
  }).filter((item) => item !== undefined);

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Story and season explorer</p>
        <h1>Seasons 1–3</h1>
      </header>

      {ep01 ? (
        <Reveal>
          <article className="paper episode-feature">
            <MediaCard asset={MEDIA.ep01} featured />
            <StatusBadge status={ep01.status} />
            <p className="kicker mono">{ep01.id}</p>
            <h2>Season 3, Episode 1 — The Facts of You</h2>
            <p>{ep01.excerpt}</p>
            <div className="episode-docs">
              {ep01Docs.map(({ doc, label }) => (
                <Link key={doc.id} to={`/story/s3-ep01?doc=${doc.id}`}>
                  {label}
                </Link>
              ))}
            </div>
            <p>
              <Link to="/story/s3-ep01">Open the Episode 1 package</Link>
            </p>
          </article>
        </Reveal>
      ) : null}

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

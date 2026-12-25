import { Link, useParams } from "react-router-dom";
import { MarkdownBody } from "../components/MarkdownBody";
import { MediaCard } from "../components/MediaCard";
import { Reveal } from "../components/Reveal";
import { StatusBadge } from "../components/StatusBadge";
import { FEATURED_CHARACTER_IDS, getDoc, publicName } from "../lib/lore";
import { castProfile } from "../lib/cast";
import { characterArt } from "../lib/media";

export function CharacterDetailPage() {
  const { id } = useParams();
  const doc = id ? getDoc(id) : undefined;
  const matrix = getDoc("char-relationship-matrix-001");

  if (!doc) {
    return (
      <div className="page">
        <h1>Dossier not found</h1>
        <Link to="/characters">Return to character database</Link>
      </div>
    );
  }

  const related = FEATURED_CHARACTER_IDS.filter((other) => other !== doc.id)
    .map((other) => getDoc(other))
    .filter((item) => item !== undefined);

  const art = characterArt(doc.id);
  const profile = castProfile(doc.id);

  return (
    <div className="page">
      {art ? (
        <Reveal className="detail-hero">
          <MediaCard asset={art} featured />
        </Reveal>
      ) : (
        <div className="cast-fallback detail-fallback" aria-hidden="true">
          {doc.title.slice(0, 1)}
        </div>
      )}
      {profile ? <p className="cast-role mono">{profile.role}</p> : null}
      <h1>{publicName(doc)}</h1>
      {profile ? (
        <>
          <p className="spotlight-epithet">{profile.epithet}</p>
          <p>
            Axiom: {profile.ability}. Persistent debt: {profile.debt}.
          </p>
        </>
      ) : null}
      <details className="meta-drawer">
        <summary>Continuity record</summary>
        <StatusBadge status={doc.status} />
        <p className="mono">{doc.path}</p>
        <p className="mono">{doc.id}</p>
      </details>
      <MarkdownBody source={doc.body} skipTitle />
      {matrix ? (
        <p>
          Relationship architecture: <Link to={`/archive/${matrix.id}`}>{matrix.title}</Link>
        </p>
      ) : null}
      <section>
        <h2>Other dossiers</h2>
        <div className="chip-row">
          {related.map((item) => (
            <Link key={item.id} className="chip" to={`/characters/${item.id}`}>
              {publicName(item)}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

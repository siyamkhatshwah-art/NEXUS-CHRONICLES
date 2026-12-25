import { Link, useParams } from "react-router-dom";
import { MarkdownBody } from "../components/MarkdownBody";
import { StatusBadge } from "../components/StatusBadge";
import { FEATURED_CHARACTER_IDS, getDoc } from "../lib/lore";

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

  return (
    <div className="page">
      <p className="kicker mono">{doc.path}</p>
      <StatusBadge status={doc.status} />
      <h1>{doc.title}</h1>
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
              {item.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

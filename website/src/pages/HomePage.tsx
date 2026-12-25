import { Link } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import {
  FEATURED_CHARACTER_IDS,
  displayTitle,
  getDoc,
  lore,
} from "../lib/lore";

export function HomePage() {
  const featured = FEATURED_CHARACTER_IDS.map((id) => getDoc(id)).filter(
    (doc) => doc !== undefined,
  );
  const v3 = getDoc("system-echo-axiom-v3-001");
  const season3 = getDoc("story-season-3-index-001");

  return (
    <div className="page home">
      <section className="hero">
        <p className="kicker mono">Franchise portal · repository canon</p>
        <h1>If reality can be rewritten, who has the right to decide which version survives?</h1>
        <p className="lede">
          Nexus Chronicles is an archival science-fantasy about fractured realms,
          witnessed claims, and the cost of continuity. This portal reads the
          repository Markdown directly.
        </p>
        <div className="hero-actions">
          <Link className="button" to="/archive">
            Search the archive
          </Link>
          <Link className="button ghost" to="/story">
            Season architecture
          </Link>
        </div>
      </section>

      <section className="stats" aria-label="Live lore statistics">
        <article>
          <strong>{lore.stats.documents}</strong>
          <span>Indexed documents</span>
        </article>
        <article>
          <strong>{lore.stats.characters}</strong>
          <span>Character files</span>
        </article>
        <article>
          <strong>{lore.stats.events}</strong>
          <span>Registered events</span>
        </article>
        <article>
          <strong>{lore.stats.eras}</strong>
          <span>Chronology eras</span>
        </article>
        <article>
          <strong>{lore.stats.redactions}</strong>
          <span>Controlled redactions</span>
        </article>
      </section>

      <section>
        <div className="section-head">
          <h2>Featured dossiers</h2>
          <Link to="/characters">Open character database</Link>
        </div>
        <div className="card-grid">
          {featured.map((doc) => (
            <Link key={doc.id} className="card" to={`/characters/${doc.id}`}>
              <StatusBadge status={doc.status} />
              <h3>{displayTitle(doc)}</h3>
              <p>{doc.excerpt}</p>
              <span className="mono">{doc.id}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="split">
        {v3 ? (
          <article className="paper">
            <p className="kicker mono">{v3.id}</p>
            <h2>{v3.title}</h2>
            <p>{v3.excerpt}</p>
            <Link to="/systems">Inspect activation law</Link>
          </article>
        ) : null}
        {season3 ? (
          <article className="paper">
            <StatusBadge status={season3.status} />
            <h2>{season3.title}</h2>
            <p>{season3.excerpt}</p>
            <Link to="/story">Open season explorer</Link>
          </article>
        ) : null}
      </section>
    </div>
  );
}

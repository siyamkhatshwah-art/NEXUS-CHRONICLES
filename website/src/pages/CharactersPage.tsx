import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import {
  FEATURED_CHARACTER_IDS,
  displayTitle,
  getDoc,
} from "../lib/lore";
import { characterArt } from "../lib/media";

export function CharactersPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const dossiers = FEATURED_CHARACTER_IDS.map((id) => getDoc(id)).filter(
    (doc) => doc !== undefined,
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dossiers.filter((doc) => {
      if (status !== "all" && doc.status !== status) return false;
      if (!q) return true;
      return doc.searchText.includes(q);
    });
  }, [dossiers, query, status]);

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Character database</p>
        <h1>Dossiers</h1>
        <p>Filter the core cast. Relationship links resolve through the repository matrix.</p>
      </header>
      <div className="toolbar">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Kuroh, Saelith, Riven…"
          aria-label="Search characters"
        />
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          aria-label="Filter by canon status"
        >
          <option value="all">All statuses</option>
          <option value="tier-a-canon">Tier A / Tier-0 equivalent</option>
          <option value="roadmap-aligned-pending">Pending ZIP merge</option>
        </select>
      </div>
      <div className="card-grid">
        {filtered.map((doc) => {
          const art = characterArt(doc.id);
          return (
            <Link key={doc.id} className="card cast-card" to={`/characters/${doc.id}`}>
              {art ? (
                <img src={art.src} alt={art.title} />
              ) : (
                <div className="cast-fallback" aria-hidden="true">
                  {displayTitle(doc).slice(0, 1)}
                </div>
              )}
              <StatusBadge status={doc.status} />
              <h3>{displayTitle(doc)}</h3>
              <p>{doc.excerpt}</p>
              <span className="mono">{doc.id}</span>
            </Link>
          );
        })}
      </div>
      {filtered.length === 0 ? <p>No dossiers match that filter.</p> : null}
    </div>
  );
}

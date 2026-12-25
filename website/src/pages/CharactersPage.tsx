import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { StatusBadge } from "../components/StatusBadge";
import { useTilt } from "../hooks/useTilt";
import {
  FEATURED_CHARACTER_IDS,
  displayTitle,
  getDoc,
} from "../lib/lore";
import { castProfile } from "../lib/cast";
import { characterArt } from "../lib/media";

function DossierCard({
  id,
  title,
  excerpt,
  status,
  delay,
}: {
  id: string;
  title: string;
  excerpt: string;
  status: string;
  delay: number;
}) {
  const tilt = useTilt<HTMLAnchorElement>();
  const art = characterArt(id);
  const profile = castProfile(id);
  return (
    <Reveal delay={delay}>
      <Link className="card cast-card tilt-card" to={`/characters/${id}`} {...tilt}>
        {art ? (
          <img src={art.src} alt={art.title} />
        ) : (
          <div className="cast-fallback" aria-hidden="true">
            {title.slice(0, 1)}
          </div>
        )}
        <StatusBadge status={status} />
        {profile ? <p className="cast-role mono">{profile.role}</p> : null}
        <h3>{title}</h3>
        {profile ? (
          <>
            <p>Ability: {profile.ability}</p>
            <p>Debt: {profile.debt}</p>
          </>
        ) : (
          <p>{excerpt}</p>
        )}
        <span className="mono">{id}</span>
      </Link>
    </Reveal>
  );
}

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
        {filtered.map((doc, index) => (
          <DossierCard
            key={doc.id}
            id={doc.id}
            title={displayTitle(doc)}
            excerpt={doc.excerpt}
            status={doc.status}
            delay={index * 50}
          />
        ))}
      </div>
      {filtered.length === 0 ? <p>No dossiers match that filter.</p> : null}
    </div>
  );
}

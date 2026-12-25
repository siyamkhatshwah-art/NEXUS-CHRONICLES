import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CharacterSpotlight } from "../components/CharacterSpotlight";
import { Reveal } from "../components/Reveal";
import { useTilt } from "../hooks/useTilt";
import { castProfile } from "../lib/cast";
import { FEATURED_CHARACTER_IDS, getDoc, publicName } from "../lib/lore";
import { characterArt } from "../lib/media";

function CastCard({ id, delay }: { id: string; delay: number }) {
  const tilt = useTilt<HTMLAnchorElement>();
  const doc = getDoc(id);
  const art = characterArt(id);
  const profile = castProfile(id);
  if (!doc) return null;
  const name = publicName(doc);
  return (
    <Reveal delay={delay}>
      <Link className="card cast-card tilt-card" to={`/characters/${id}`} {...tilt}>
        {art ? (
          <img
            src={art.src}
            alt={name}
            style={{ objectPosition: profile?.thumbFocal ?? "50% 18%" }}
          />
        ) : (
          <div className="cast-fallback" aria-hidden="true">
            {name.slice(0, 1)}
          </div>
        )}
        {profile ? <p className="cast-role mono">{profile.role}</p> : null}
        <h3>{name}</h3>
        {profile ? (
          <>
            <p>Axiom: {profile.ability}</p>
            <p>Debt: {profile.debt}</p>
          </>
        ) : null}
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
        <p className="kicker mono">The cast</p>
        <h1>Leads and antagonists</h1>
        <p>Seven lives bound by unpaid debts, omitted names, and a vacant throne.</p>
      </header>
      <CharacterSpotlight />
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
          <CastCard key={doc.id} id={doc.id} delay={index * 50} />
        ))}
      </div>
      {filtered.length === 0 ? <p>No cast members match that search.</p> : null}
    </div>
  );
}

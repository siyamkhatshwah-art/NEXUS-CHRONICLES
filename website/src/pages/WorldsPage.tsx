import { useState } from "react";
import { MarkdownBody } from "../components/MarkdownBody";
import { MediaCard } from "../components/MediaCard";
import { StatusBadge } from "../components/StatusBadge";
import { CORE_FACTION_IDS, WORLD_IDS, getDoc } from "../lib/lore";
import { MEDIA } from "../lib/media";

export function WorldsPage() {
  const worlds = WORLD_IDS.map((id) => getDoc(id)).filter((doc) => doc !== undefined);
  const factions = CORE_FACTION_IDS.map((id) => getDoc(id)).filter(
    (doc) => doc !== undefined,
  );
  const [worldId, setWorldId] = useState(worlds[0]?.id ?? "");
  const [factionId, setFactionId] = useState(factions[0]?.id ?? "");
  const world = getDoc(worldId);
  const faction = getDoc(factionId);

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">World and faction explorer</p>
        <h1>Realms, institutions, and moral limits</h1>
      </header>

      <section className="showcase-pair worlds-showcase">
        <MediaCard asset={MEDIA.archiveCitadel} featured />
        <MediaCard asset={MEDIA.vaelDistrict} featured />
      </section>

      <section>
        <h2>Worlds</h2>
        <div className="chip-row">
          {worlds.map((doc) => (
            <button
              key={doc.id}
              type="button"
              className={doc.id === worldId ? "chip active" : "chip"}
              onClick={() => setWorldId(doc.id)}
            >
              {doc.title}
            </button>
          ))}
        </div>
        {world ? (
          <article className="paper">
            <StatusBadge status={world.status} />
            <h3>{world.title}</h3>
            <MarkdownBody source={world.body} skipTitle />
          </article>
        ) : null}
      </section>

      <section>
        <h2>Core factions</h2>
        <p>
          Each faction is shown with its legitimate objective, internal
          disagreement, and moral limitation as recorded in the repository.
        </p>
        <div className="chip-row">
          {factions.map((doc) => (
            <button
              key={doc.id}
              type="button"
              className={doc.id === factionId ? "chip active" : "chip"}
              onClick={() => setFactionId(doc.id)}
            >
              {doc.title}
            </button>
          ))}
        </div>
        {faction ? (
          <article className="paper">
            <StatusBadge status={faction.status} />
            <p className="mono">{faction.id}</p>
            <h3>{faction.title}</h3>
            <MarkdownBody source={faction.body} skipTitle />
          </article>
        ) : null}
      </section>
    </div>
  );
}

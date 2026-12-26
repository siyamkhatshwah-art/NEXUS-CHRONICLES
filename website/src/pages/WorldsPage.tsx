import { useState } from "react";
import { MarkdownBody } from "../components/MarkdownBody";
import { MediaCard } from "../components/MediaCard";
import { Reveal } from "../components/Reveal";
import { SlidingPills } from "../components/SlidingPills";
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
        <Reveal>
          <MediaCard asset={MEDIA.archiveCitadel} featured />
        </Reveal>
        <Reveal delay={80}>
          <MediaCard asset={MEDIA.vaelDistrict} featured />
        </Reveal>
      </section>

      <section>
        <h2>Worlds</h2>
        <SlidingPills className="chip-row" activeKey={worldId}>
          {worlds.map((doc) => (
            <button
              key={doc.id}
              type="button"
              aria-selected={doc.id === worldId}
              className={doc.id === worldId ? "chip active" : "chip"}
              onClick={() => setWorldId(doc.id)}
            >
              {doc.title}
            </button>
          ))}
        </SlidingPills>
        {world ? (
          <article className="paper tab-stage" key={world.id}>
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
        <SlidingPills className="chip-row" activeKey={factionId}>
          {factions.map((doc) => (
            <button
              key={doc.id}
              type="button"
              aria-selected={doc.id === factionId}
              className={doc.id === factionId ? "chip active" : "chip"}
              onClick={() => setFactionId(doc.id)}
            >
              {doc.title}
            </button>
          ))}
        </SlidingPills>
        {faction ? (
          <article className="paper tab-stage" key={faction.id}>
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

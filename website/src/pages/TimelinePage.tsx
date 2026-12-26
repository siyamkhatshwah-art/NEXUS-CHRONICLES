import { MarkdownBody } from "../components/MarkdownBody";
import { Reveal } from "../components/Reveal";
import { StatusBadge } from "../components/StatusBadge";
import { ERA_ORDER, getDoc, lore } from "../lib/lore";

export function TimelinePage() {
  const events = lore.documents.filter((doc) => doc.type === "event");

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Historical chronology</p>
        <h1>Era-ordered event timeline</h1>
      </header>
      <ol className="timeline">
        {ERA_ORDER.map((eraId, index) => {
          const era = getDoc(eraId);
          const eraEvents = events.filter((event) => event.eraId === eraId);
          return (
            <Reveal key={eraId} as="li" className="timeline-era" delay={index * 60}>
              <div className="timeline-marker" />
              <div>
                <p className="mono">{eraId}</p>
                <h2>{era?.title ?? eraId}</h2>
                {era ? <p>{era.excerpt}</p> : null}
                <div className="stack">
                  {eraEvents.map((event) => (
                    <article key={event.id} className="paper">
                      <StatusBadge status={event.status} />
                      <p className="mono">{event.id}</p>
                      <h3>{event.title}</h3>
                      <MarkdownBody source={event.body} skipTitle />
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}

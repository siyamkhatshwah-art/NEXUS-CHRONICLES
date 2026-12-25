import { useState } from "react";
import { Link } from "react-router-dom";
import { MarkdownBody } from "../components/MarkdownBody";
import { PremierePlayer } from "../components/PremierePlayer";
import { SlidingPills } from "../components/SlidingPills";
import { StatusBadge } from "../components/StatusBadge";
import { getDoc } from "../lib/lore";
import {
  seasonOneEpisodes,
  seasonThreeEpisodes,
  seasonTwoEpisodes,
  type SagaEpisode,
} from "../lib/saga";

const EP01_DOCS = [
  ["story-s3-ep01-treatment-001", "Treatment"],
  ["story-s3-ep01-scene-outline-001", "Scene outline"],
  ["story-s3-ep01-screenplay-001", "Screenplay"],
  ["story-s3-ep01-audit-001", "Audit log"],
] as const;

const VIEWS = [
  ["s1", "Season 1"],
  ["s2", "Season 2"],
  ["s3", "Season 3"],
  ["saga", "Saga Pitch"],
] as const;

function EpisodeGrid({ episodes }: { episodes: SagaEpisode[] }) {
  return (
    <div className="episode-grid">
      {episodes.map((episode) => (
        <article key={episode.number} className="card static episode-card">
          <span className="mono">Episode {episode.number}</span>
          <h3>{episode.title}</h3>
          <p>{episode.synopsis}</p>
        </article>
      ))}
    </div>
  );
}

export function StoryPage() {
  const [view, setView] = useState<(typeof VIEWS)[number][0]>("s3");
  const s1 = getDoc("story-s1-arc-design-001");
  const s2 = getDoc("story-s2-arc-design-001");
  const s3 = getDoc("story-season-3-index-001");
  const bridge = getDoc("story-saga-bridge-001");
  const ep01 = getDoc("story-s3-ep01-index-001");
  const ep01Docs = EP01_DOCS.map(([id, label]) => {
    const doc = getDoc(id);
    return doc ? { doc, label } : undefined;
  }).filter((item) => item !== undefined);

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">3-season anime saga</p>
        <h1>Seasons 1–3</h1>
        <p>Thirty-six episodes across The Fracture, The Constructed Crown, and The Unwritten Testimony.</p>
      </header>

      <SlidingPills className="chip-row" activeKey={view}>
        {VIEWS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-selected={view === id}
            className={view === id ? "chip active" : "chip"}
            onClick={() => setView(id)}
          >
            {label}
          </button>
        ))}
      </SlidingPills>

      {view === "s1" ? (
        <section className="tab-stage" key="s1">
          <p className="kicker mono">Season 1</p>
          <h2>The Fracture</h2>
          {s1 ? <StatusBadge status={s1.status} /> : null}
          <p>If your history is false, are your choices still yours?</p>
          <EpisodeGrid episodes={seasonOneEpisodes()} />
          {s1 ? (
            <article className="paper">
              <MarkdownBody source={s1.body} skipTitle />
            </article>
          ) : null}
        </section>
      ) : null}

      {view === "s2" ? (
        <section className="tab-stage" key="s2">
          <p className="kicker mono">Season 2</p>
          <h2>The Constructed Crown</h2>
          {s2 ? <StatusBadge status={s2.status} /> : null}
          <p>If a lie keeps a city standing, what is owed to the people buried in its foundation?</p>
          <EpisodeGrid episodes={seasonTwoEpisodes()} />
          {s2 ? (
            <article className="paper">
              <MarkdownBody source={s2.body} skipTitle />
            </article>
          ) : null}
        </section>
      ) : null}

      {view === "s3" ? (
        <section className="tab-stage" key="s3">
          <p className="kicker mono">Season 3</p>
          <h2>The Unwritten Testimony</h2>
          {s3 ? <StatusBadge status={s3.status} /> : null}
          <PremierePlayer />
          {ep01 ? (
            <article className="paper episode-feature">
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
          ) : null}
          <EpisodeGrid episodes={seasonThreeEpisodes()} />
        </section>
      ) : null}

      {view === "saga" ? (
        <section className="tab-stage" key="saga">
          <p className="kicker mono">Saga continuity and pitch</p>
          <h2>Why Nexus Chronicles</h2>
          {bridge ? (
            <article className="paper">
              <StatusBadge status={bridge.status} />
              <MarkdownBody source={bridge.body} skipTitle />
            </article>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}

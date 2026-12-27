import { useState } from "react";
import { Link } from "react-router-dom";
import { InlineMarkdown, MarkdownBody } from "../components/MarkdownBody";
import { toFanMarkdown } from "../lib/fan-copy";
import { PremierePlayer } from "../components/PremierePlayer";
import { SlidingPills } from "../components/SlidingPills";
import { SupportNote } from "../components/SupportNote";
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
          {episode.synopsis ? (
            <p>
              <InlineMarkdown text={episode.synopsis} />
            </p>
          ) : episode.pending ? (
            <p>Title only. The episode is not yet released.</p>
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function StoryPage() {
  const [view, setView] = useState<(typeof VIEWS)[number][0]>("s3");
  const s1 = getDoc("story-s1-arc-design-001");
  const s2 = getDoc("story-s2-arc-design-001");
  const bridge = getDoc("story-saga-bridge-001");
  const ep01 = getDoc("story-s3-ep01-index-001");
  const ep01Docs = EP01_DOCS.map(([id, label]) => {
    const doc = getDoc(id);
    return doc ? { doc, label } : undefined;
  }).filter((item) => item !== undefined);

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Opening trilogy · 6-season cosmological saga</p>
        <h1>Seasons 1–3</h1>
        <p>The Opening Trilogy — The Fracture (12 episodes), The Constructed Crown, and The Unwritten Testimony — inside a larger six-season cosmological saga. Chapter 0 and Season 3 Episode 1 are readable now; later Season 3 episodes are titles only, and Seasons 4–6 remain unmapped.</p>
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
          <p>If your history is false, are your choices still yours?</p>
          <EpisodeGrid episodes={seasonOneEpisodes()} />
          {s1 ? (
            <article className="paper">
              <MarkdownBody source={toFanMarkdown(s1.body)} skipTitle fan />
            </article>
          ) : null}
        </section>
      ) : null}

      {view === "s2" ? (
        <section className="tab-stage" key="s2">
          <p className="kicker mono">Season 2</p>
          <h2>The Constructed Crown</h2>
          <p>If a lie keeps a city standing, what is owed to the people buried in its foundation?</p>
          <EpisodeGrid episodes={seasonTwoEpisodes()} />
          {s2 ? (
            <article className="paper">
              <MarkdownBody source={toFanMarkdown(s2.body)} skipTitle fan />
            </article>
          ) : null}
        </section>
      ) : null}

      {view === "s3" ? (
        <section className="tab-stage" key="s3">
          <p className="kicker mono">Season 3</p>
          <h2>The Unwritten Testimony</h2>
          <PremierePlayer />
          {ep01 ? (
            <article className="paper episode-feature">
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
                <Link to="/story/s3-ep01">Read Episode 1</Link>
            {" · "}
            <Link to="/chapter-0">Read Chapter 0</Link>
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
              <MarkdownBody source={toFanMarkdown(bridge.body)} skipTitle fan />
            </article>
          ) : null}
        </section>
      ) : null}

      <SupportNote />
    </div>
  );
}

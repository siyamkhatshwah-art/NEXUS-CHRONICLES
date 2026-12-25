import { PremierePlayer } from "../components/PremierePlayer";
import { MEDIA } from "../lib/media";

export function TrailersPage() {
  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Trailers and PV</p>
        <h1>Watch the saga</h1>
        <p>Two stereo-scored teasers. Play with sound, then open fullscreen.</p>
      </header>
      <section className="trailer-stack">
        <article>
          <h2>Engine of Echoes</h2>
          <p>The vacant Narrative Throne, scored with the Silent Bell.</p>
          <PremierePlayer
            src={MEDIA.heroReelAudio}
            poster={MEDIA.heroPosterJpg}
            playLabel="Play the franchise trailer"
          />
        </article>
        <article>
          <h2>Season 3 premiere — The Facts of You</h2>
          <p>Kuroh and Saelith on the rain bridge.</p>
          <PremierePlayer />
        </article>
      </section>
    </div>
  );
}

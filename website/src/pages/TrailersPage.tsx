import { Link } from "react-router-dom";
import { PremierePlayer } from "../components/PremierePlayer";
import { MEDIA } from "../lib/media";

export function TrailersPage() {
  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Trailers and PV</p>
        <h1>Watch the saga</h1>
        <p>Launch the Interactive Overture, then play the stereo-scored teasers.</p>
      </header>
      <section className="overture-hub">
        <p className="kicker mono">Interactive Overture</p>
        <h2>Strike the Silent Bell</h2>
        <p>A full-screen particle overture: the Engine of Echoes, the Hairline Severance, and the Season 3 concept frames.</p>
        <Link className="button primary" to="/overture">
          Launch Interactive Overture
        </Link>
      </section>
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

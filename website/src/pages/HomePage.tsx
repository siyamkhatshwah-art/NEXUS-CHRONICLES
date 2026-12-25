import { Link } from "react-router-dom";
import { CharacterSpotlight } from "../components/CharacterSpotlight";
import { HeroReel } from "../components/HeroReel";
import { MediaCard } from "../components/MediaCard";
import { PremierePlayer } from "../components/PremierePlayer";
import { Reveal } from "../components/Reveal";
import { GALLERY, MEDIA } from "../lib/media";

const CLASHES = [
  {
    title: "Hairline and First Severance",
    user: "Kuroh",
    axiom: "Hairline and First Severance",
    boundary: "Perception identifies seams. Severance cuts false couplings and never creates from nothing.",
    debt: "Sensory bleed and the left-knuckle Echo Scar",
  },
  {
    title: "Counterbeat and Recognition Debt",
    user: "Saelith",
    axiom: "Counterbeat",
    boundary: "Delays a collapse. Cannot erase it or restore what the debt has taken.",
    debt: "Recognition Debt: the facts remain, the warmth does not",
  },
  {
    title: "Horizon Cut",
    user: "Orion",
    axiom: "Horizon Cut",
    boundary: "A denied road remains a road only if someone accepts the cost of its boundary.",
    debt: "Every opened route removes a safeguard",
  },
  {
    title: "Omission and the Omitted Ledger",
    user: "Veyra Nul and the Modern Chronicler",
    axiom: "Omission and Editorial Continuity",
    boundary: "What a story excludes still shapes what remains. The Chronicler cannot create truth.",
    debt: "Protective omission removes a person from the record; every edit leaves rejected alternatives",
  },
] as const;

export function HomePage() {
  return (
    <div className="home">
      <HeroReel />

      <section className="production-ticker" aria-label="Production status">
        <p>SEASON 3 IN SCREENPLAY DEVELOPMENT · EPISODE 1 SCRIPT DRAFT COMPLETE · 3 SEASONS · 36 EPISODES</p>
      </section>

      <section className="band premiere premiere-bleed">
        <Reveal className="premiere-media">
          <PremierePlayer />
        </Reveal>
        <Reveal className="premiere-copy" delay={90}>
          <p className="kicker mono">Season 3 premiere</p>
          <h2>The Facts of You</h2>
          <p>
            When only the facts survive—without warmth, consent, or official
            recognition—what makes a life or a bond still real?
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/story/s3-ep01?doc=story-s3-ep01-screenplay-001">
              Read Episode 1
            </Link>
            <Link className="button ghost" to="/story">
              Explore the Saga
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="band cast-band">
        <div className="band-inner">
          <Reveal className="section-head">
            <h2>Cast and antagonists</h2>
            <Link to="/characters">Meet the cast</Link>
          </Reveal>
          <CharacterSpotlight />
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <Reveal className="section-head">
            <h2>Signature Clashes</h2>
            <Link to="/systems">Open the power system</Link>
          </Reveal>
          <div className="clash-grid">
            {CLASHES.map((clash, index) => (
              <Reveal key={clash.title} delay={index * 60}>
                <Link className="card static clash-card" to="/systems">
                  <span className="mono">{clash.user}</span>
                  <h3>{clash.title}</h3>
                  <p>Axiom: {clash.axiom}</p>
                  <p>Boundary: {clash.boundary}</p>
                  <p>Debt: {clash.debt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band pitch-band">
        <div className="band-inner">
          <Reveal className="section-head">
            <div>
              <p className="kicker mono">The saga</p>
              <h2>Why Nexus Chronicles</h2>
            </div>
            <Link to="/story">Explore the Saga</Link>
          </Reveal>
          <div className="pitch-grid">
            <article className="card static">
              <h3>Three seasons, thirty-six episodes</h3>
              <p>The Fracture, The Constructed Crown, and The Unwritten Testimony.</p>
            </article>
            <article className="card static">
              <h3>Seven lives, one vacant throne</h3>
              <p>Kuroh, Saelith, Orion, and Nyx face Veyra Nul, the Modern Chronicler, and Riven.</p>
            </article>
            <article className="card static">
              <h3>Power that always collects</h3>
              <p>Every clash needs a Claim, Anchor, Witness, Boundary, and Debt.</p>
            </article>
            <article className="card static">
              <h3>A world that remembers the cost</h3>
              <p>No clean reset. Scars, omitted names, and unpaid debts carry into the next season.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <Reveal className="section-head">
            <h2>Worlds and realms</h2>
            <Link to="/worlds">Enter the realms</Link>
          </Reveal>
          <div className="showcase-pair">
            <MediaCard asset={MEDIA.archiveCitadel} featured />
            <MediaCard asset={MEDIA.vaelDistrict} featured />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <Reveal className="section-head">
            <h2>Key art</h2>
            <Link to="/trailers">Trailers / PV</Link>
          </Reveal>
          <div className="gallery-grid">
            {GALLERY.map((asset) => (
              <MediaCard key={asset.id} asset={asset} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

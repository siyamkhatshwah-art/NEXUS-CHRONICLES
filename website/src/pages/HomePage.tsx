import { Link } from "react-router-dom";
import { CharacterSpotlight } from "../components/CharacterSpotlight";
import { FoundingFans } from "../components/FoundingFans";
import { HeroReel } from "../components/HeroReel";
import { MediaCard } from "../components/MediaCard";
import { PremierePlayer } from "../components/PremierePlayer";
import { Reveal } from "../components/Reveal";
import { LENS_COPY } from "../lib/lens-copy";
import { assetUrl } from "../lib/asset";
import { GALLERY, MEDIA } from "../lib/media";
import { useLens } from "../components/lens-context";

const CLASHES = [
  {
    title: "Hairline and First Severance",
    user: "Kuroh",
    axiom: "Hairline and First Severance",
    boundary: "Perception identifies seams. Severance cuts false couplings and never creates from nothing.",
    debt: "Sensory bleed and the left-knuckle Echo Scar",
    art: MEDIA.kuroh.src,
  },
  {
    title: "Counterbeat and Recognition Debt",
    user: "Saelith",
    axiom: "Counterbeat",
    boundary: "Delays a collapse. Cannot erase it or restore what the debt has taken.",
    debt: "Recognition Debt: the facts remain, the warmth does not",
    art: MEDIA.saelith.src,
  },
  {
    title: "Horizon Cut",
    user: "Orion",
    axiom: "Horizon Cut",
    boundary: "A denied road remains a road only if someone accepts the cost of its boundary.",
    debt: "Every opened route removes a safeguard",
    art: MEDIA.orion.src,
  },
  {
    title: "Omission and the Omitted Ledger",
    user: "Veyra Nul and the Modern Chronicler",
    axiom: "Omission and Editorial Continuity",
    boundary: "What a story excludes still shapes what remains. The Chronicler cannot create truth.",
    debt: "Protective omission removes a person from the record; every edit leaves rejected alternatives",
    art: MEDIA.veyra.src,
  },
] as const;

export function HomePage() {
  const { lens } = useLens();
  return (
    <div className="home">
      <HeroReel />

      <section className="production-ticker" aria-label="Production status">
        <p>ORIGINAL ANIME & MANGA IP · CHAPTER 0 PROLOGUE & EPISODE 1 LIVE</p>
      </section>

      <section className="band premiere premiere-bleed">
        <Reveal className="premiere-media">
          <PremierePlayer />
        </Reveal>
        <Reveal className="premiere-copy" delay={90}>
          <p className="kicker mono">Season 3 premiere</p>
          <h2>The Facts of You</h2>
          <p>{LENS_COPY.premiere[lens]}</p>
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

      <section className="band chapter-teaser">
        <div className="band-inner chapter-teaser-grid">
          <Reveal>
            <p className="kicker mono">Chapter 0</p>
            <h2>The Facts of You — Prologue</h2>
            <p>
              Four ink-and-gold panels from the premiere cold open. Rain ticks. Then, on Saelith&apos;s
              Recognition Debt beat, every sound is excised.
            </p>
            <div className="hero-actions">
              <Link className="button primary" to="/chapter-0">
                Read Chapter 0
              </Link>
              <Link className="button ghost" to="/story/s3-ep01?doc=story-s3-ep01-screenplay-001">
                Read Episode 1
              </Link>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Link className="chapter-teaser-art" to="/chapter-0">
              <img
                src={assetUrl("media/manga/manga-ch0-p3.webp")}
                alt="Saelith in the Chapter 0 prologue"
                loading="lazy"
              />
            </Link>
          </Reveal>
        </div>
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
                <Link className="clash-card" to="/systems">
                  <img src={clash.art} alt="" loading="lazy" />
                  <span className="clash-seam" aria-hidden="true" />
                  <span className="mono">{clash.user}</span>
                  <h3>{clash.title}</h3>
                  <p className="clash-pill">Axiom · {clash.axiom}</p>
                  <p className="clash-pill">Boundary · {clash.boundary}</p>
                  <p className="clash-pill">Permanent Debt · {clash.debt}</p>
                  <span className="clash-lab">Open the power system →</span>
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
              <p>The Fracture, The Constructed Crown, and The Unwritten Testimony. Chapter 0 and Episode 1 are live; later Season 3 episodes are titles only.</p>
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
            <div>
              <MediaCard asset={MEDIA.vaelDistrict} featured />
              <p className="lens-caption">{LENS_COPY.vael[lens]}</p>
            </div>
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

      <FoundingFans />
    </div>
  );
}

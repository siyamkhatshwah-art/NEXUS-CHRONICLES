import { Link } from "react-router-dom";
import { CountUp } from "../components/CountUp";
import { HeroReel } from "../components/HeroReel";
import { MediaCard } from "../components/MediaCard";
import { PremierePlayer } from "../components/PremierePlayer";
import { Reveal } from "../components/Reveal";
import { StatusBadge } from "../components/StatusBadge";
import { useTilt } from "../hooks/useTilt";
import { castProfile } from "../lib/cast";
import {
  FEATURED_CHARACTER_IDS,
  displayTitle,
  getDoc,
  lore,
} from "../lib/lore";
import { GALLERY, MEDIA, characterArt } from "../lib/media";

function CastCard({
  id,
  title,
  status,
  delay,
}: {
  id: string;
  title: string;
  status: string;
  delay: number;
}) {
  const tilt = useTilt<HTMLAnchorElement>();
  const art = characterArt(id);
  const profile = castProfile(id);
  return (
    <Reveal delay={delay}>
      <Link className="card cast-card tilt-card" to={`/characters/${id}`} {...tilt}>
        {art ? (
          <img src={art.src} alt={art.title} />
        ) : (
          <div className="cast-fallback" aria-hidden="true">
            {title.slice(0, 1)}
          </div>
        )}
        <StatusBadge status={status} />
        {profile ? <p className="cast-role mono">{profile.role}</p> : null}
        <h3>{title}</h3>
        {profile ? (
          <>
            <p>Ability: {profile.ability}</p>
            <p>Debt: {profile.debt}</p>
          </>
        ) : null}
        <span className="mono">{id}</span>
      </Link>
    </Reveal>
  );
}

export function HomePage() {
  const featured = FEATURED_CHARACTER_IDS.map((id) => getDoc(id)).filter(
    (doc) => doc !== undefined,
  );
  const ep01 = getDoc("story-s3-ep01-index-001");
  const stats = [
    [lore.stats.documents, "Indexed documents"],
    [lore.stats.characters, "Character files"],
    [lore.stats.events, "Registered events"],
    [lore.stats.eras, "Chronology eras"],
    [lore.stats.redactions, "Controlled redactions"],
  ] as const;

  return (
    <div className="home">
      <HeroReel />

      <section className="band">
        <div className="band-inner stats" aria-label="Live lore statistics">
          {stats.map(([value, label], index) => (
            <Reveal key={label} delay={index * 70}>
              <article>
                <strong>
                  <CountUp value={value} />
                </strong>
                <span>{label}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band pitch-band">
        <div className="band-inner">
          <Reveal className="section-head">
            <div>
              <p className="kicker mono">Franchise pitch</p>
              <h2>Why Nexus Chronicles</h2>
            </div>
            <Link to="/story">Open the 36-episode saga</Link>
          </Reveal>
          <div className="pitch-grid">
            <Reveal>
              <article className="card static">
                <span className="mono">01</span>
                <h3>36-episode mapped saga</h3>
                <p>
                  Three prestige cours: The Fracture, The Constructed Crown, and
                  The Unwritten Testimony.
                </p>
              </article>
            </Reveal>
            <Reveal delay={60}>
              <article className="card static">
                <span className="mono">02</span>
                <h3>7 leads and antagonists</h3>
                <p>
                  Kuroh, Saelith, Orion, and Nyx face Veyra Nul, the Modern
                  Chronicler, and the abdicated monarch Riven.
                </p>
              </article>
            </Reveal>
            <Reveal delay={120}>
              <article className="card static">
                <span className="mono">03</span>
                <h3>Echo/Axiom V3 combat</h3>
                <p>
                  Every fight is a Claim, Anchor, Witness, Boundary, and Debt.
                  Signature moments include Hairline, First Severance, and
                  Saelith&apos;s Recognition Debt.
                </p>
              </article>
            </Reveal>
            <Reveal delay={180}>
              <article className="card static">
                <span className="mono">04</span>
                <h3>Single-source lore engine</h3>
                <p>
                  The portal indexes repository Markdown at build time, so the
                  public archive and the saga stay on one continuity record.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="band premiere">
        <Reveal className="premiere-media">
          <PremierePlayer />
        </Reveal>
        <Reveal className="premiere-copy" delay={90}>
          {ep01 ? <StatusBadge status={ep01.status} /> : null}
          <p className="kicker mono">Season 3 premiere spotlight</p>
          <h2>The Facts of You</h2>
          <p>
            When only the facts survive—without warmth, consent, or official
            recognition—what makes a life or a bond still real?
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/story/s3-ep01?doc=story-s3-ep01-screenplay-001">
              Open the screenplay
            </Link>
            <Link className="button ghost" to="/story/s3-ep01?doc=story-s3-ep01-audit-001">
              Read the audit log
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="band">
        <div className="band-inner">
          <Reveal className="section-head">
            <h2>Cast and antagonists</h2>
            <Link to="/characters">Open character database</Link>
          </Reveal>
          <div className="card-grid cast-grid">
            {featured.map((doc, index) => (
              <CastCard
                key={doc.id}
                id={doc.id}
                title={displayTitle(doc)}
                status={doc.status}
                delay={index * 55}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <Reveal className="section-head">
            <h2>Worlds and realms</h2>
            <Link to="/worlds">Open the explorer</Link>
          </Reveal>
          <div className="showcase-pair">
            <Reveal>
              <MediaCard asset={MEDIA.archiveCitadel} featured />
            </Reveal>
            <Reveal delay={80}>
              <MediaCard asset={MEDIA.vaelDistrict} featured />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <Reveal className="section-head">
            <h2>Media gallery</h2>
            <span className="mono">Open any still full-screen</span>
          </Reveal>
          <div className="gallery-grid">
            {GALLERY.map((asset, index) => (
              <Reveal key={asset.id} delay={index * 40}>
                <MediaCard asset={asset} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

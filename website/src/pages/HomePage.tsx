import { Link } from "react-router-dom";
import { HeroReel } from "../components/HeroReel";
import { MediaCard } from "../components/MediaCard";
import { StatusBadge } from "../components/StatusBadge";
import {
  FEATURED_CHARACTER_IDS,
  displayTitle,
  getDoc,
  lore,
} from "../lib/lore";
import { GALLERY, MEDIA, characterArt } from "../lib/media";

export function HomePage() {
  const featured = FEATURED_CHARACTER_IDS.map((id) => getDoc(id)).filter(
    (doc) => doc !== undefined,
  );
  const ep01 = getDoc("story-s3-ep01-index-001");

  return (
    <div className="home">
      <HeroReel />

      <section className="band">
        <div className="band-inner stats" aria-label="Live lore statistics">
          <article>
            <strong>{lore.stats.documents}</strong>
            <span>Indexed documents</span>
          </article>
          <article>
            <strong>{lore.stats.characters}</strong>
            <span>Character files</span>
          </article>
          <article>
            <strong>{lore.stats.events}</strong>
            <span>Registered events</span>
          </article>
          <article>
            <strong>{lore.stats.eras}</strong>
            <span>Chronology eras</span>
          </article>
          <article>
            <strong>{lore.stats.redactions}</strong>
            <span>Controlled redactions</span>
          </article>
        </div>
      </section>

      <section className="band premiere">
        <div className="premiere-media">
          <MediaCard asset={MEDIA.ep01} featured />
        </div>
        <div className="premiere-copy">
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
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>Character showcase</h2>
            <Link to="/characters">Open character database</Link>
          </div>
          <div className="showcase-pair">
            <MediaCard asset={MEDIA.kuroh} featured />
            <MediaCard asset={MEDIA.saelith} featured />
          </div>
          <div className="card-grid cast-grid">
            {featured.map((doc) => {
              const art = characterArt(doc.id);
              return (
                <Link key={doc.id} className="card cast-card" to={`/characters/${doc.id}`}>
                  {art ? (
                    <img src={art.src} alt="" />
                  ) : (
                    <div className="cast-fallback" aria-hidden="true">
                      {displayTitle(doc).slice(0, 1)}
                    </div>
                  )}
                  <StatusBadge status={doc.status} />
                  <h3>{displayTitle(doc)}</h3>
                  <p>{doc.excerpt}</p>
                  <span className="mono">{doc.id}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>Worlds and realms</h2>
            <Link to="/worlds">Open the explorer</Link>
          </div>
          <div className="showcase-pair">
            <MediaCard asset={MEDIA.archiveCitadel} featured />
            <MediaCard asset={MEDIA.vaelDistrict} featured />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>Media gallery</h2>
            <span className="mono">Open any still full-screen</span>
          </div>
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

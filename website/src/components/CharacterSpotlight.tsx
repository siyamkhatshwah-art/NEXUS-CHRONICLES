import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { CAST, castProfile } from "../lib/cast";
import { SPOTLIGHT_LENS } from "../lib/lens-copy";
import { characterArt } from "../lib/media";
import { useLens } from "./lens-context";
import { useLightbox } from "./lightbox-context";

export function CharacterSpotlight() {
  const [activeId, setActiveId] = useState(CAST[0].id);
  const profile = castProfile(activeId) ?? CAST[0];
  const art = characterArt(profile.id);
  const { lens } = useLens();
  const { open } = useLightbox();
  const lensLine = SPOTLIGHT_LENS[profile.id]?.[lens] ?? profile.epithet;

  return (
    <section className="spotlight" aria-label="Character spotlight">
      <div className="spotlight-stage" key={profile.id}>
        {art ? (
          <img
            src={art.src}
            alt={profile.shortName}
            loading="lazy"
            style={{ objectPosition: profile.stageFocal }}
          />
        ) : null}
        <div className="spotlight-scrim" />
        <div className="spotlight-copy">
          <p className="cast-role mono">{profile.role}</p>
          <h2>{profile.shortName}</h2>
          <p className="spotlight-epithet">{lensLine}</p>
          <p>Axiom: {profile.ability}</p>
          <p>Debt: {profile.debt}</p>
          <div className="hero-actions">
            <Link className="button ghost" to={`/characters/${profile.id}`}>
              View {profile.shortName}
            </Link>
            {art ? (
              <button type="button" className="button ghost" onClick={() => open(art)}>
                Inspect Key Visual (HD)
              </button>
            ) : null}
          </div>
        </div>
      </div>
      <div className="portrait-rail">
        {CAST.map((entry) => {
          const portrait = characterArt(entry.id);
          return (
            <button
              key={entry.id}
              type="button"
              className={entry.id === profile.id ? "portrait active" : "portrait"}
              aria-pressed={entry.id === profile.id}
              aria-label={entry.shortName}
              onClick={() => setActiveId(entry.id)}
            >
              {portrait ? (
                <img
                  src={portrait.src}
                  alt=""
                  style={{ objectPosition: entry.thumbFocal } as CSSProperties}
                />
              ) : null}
              <span>{entry.shortName}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { CAST, castProfile } from "../lib/cast";
import { characterArt } from "../lib/media";

export function CharacterSpotlight() {
  const [activeId, setActiveId] = useState(CAST[0].id);
  const profile = castProfile(activeId) ?? CAST[0];
  const art = characterArt(profile.id);

  return (
    <section className="spotlight" aria-label="Character spotlight">
      <div className="spotlight-stage" key={profile.id}>
        {art ? <img src={art.src} alt={profile.shortName} /> : null}
        <div className="spotlight-copy">
          <p className="cast-role mono">{profile.role}</p>
          <h2>{profile.shortName}</h2>
          <p className="spotlight-epithet">{profile.epithet}</p>
          <p>Axiom: {profile.ability}</p>
          <p>Debt: {profile.debt}</p>
          <Link className="button ghost" to={`/characters/${profile.id}`}>
            View {profile.shortName}
          </Link>
        </div>
      </div>
      <div className="portrait-rail" role="list">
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
              {portrait ? <img src={portrait.src} alt="" /> : null}
              <span>{entry.shortName}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

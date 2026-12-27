import { Reveal } from "./Reveal";
import { SupportLink } from "./SupportLink";

export function FoundingFans() {
  return (
    <section className="band founding-fans" id="support" aria-labelledby="founding-fans-heading">
      <div className="band-inner">
        <Reveal className="founding-fans-panel">
          <div className="founding-fans-copy">
            <p className="kicker mono">Founding Fans</p>
            <h2 id="founding-fans-heading">Support Nexus Chronicles</h2>
            <p>
              Back independent South African sci-fantasy manga and animation development. Fan support
              on{" "}
              <span className="nowrap">Ko-fi</span> keeps Chapter 0, Episode 1, and this portal public
              while the next pages and reels are made.
            </p>
          </div>
          <SupportLink className="button primary">Support on Ko-fi</SupportLink>
        </Reveal>
      </div>
    </section>
  );
}

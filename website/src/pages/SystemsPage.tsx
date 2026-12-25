import { MarkdownBody } from "../components/MarkdownBody";
import { StatusBadge } from "../components/StatusBadge";
import { getDoc } from "../lib/lore";

const requirements = [
  ["Claim", "A specific, limited statement about reality."],
  ["Anchor", "The claim must attach to something that already exists."],
  ["Witness", "An independent witness or record must be able to register the claim."],
  ["Boundary", "Every claim has a duration, range, target, cost, or forbidden side effect."],
  ["Debt", "If reality accepts the claim, Narrative Debt follows and cannot be erased."],
] as const;

const stages = [
  "Perception",
  "Bounded Expression",
  "Relational Expression",
  "Domain",
  "Stewardship",
] as const;

export function SystemsPage() {
  const v3 = getDoc("system-echo-axiom-v3-001");
  const v2 = getDoc("system-echo-axiom-v2-001");

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Echo / Axiom V3</p>
        <h1>Activation, progression, and absolute restrictions</h1>
      </header>

      <section>
        <h2>Five activation requirements</h2>
        <div className="card-grid">
          {requirements.map(([name, text], index) => (
            <article key={name} className="card static">
              <span className="mono">0{index + 1}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Five-stage progression</h2>
        <ol className="stage-row">
          {stages.map((stage, index) => (
            <li key={stage}>
              <span className="mono">{index + 1}</span>
              <strong>{stage}</strong>
            </li>
          ))}
        </ol>
      </section>

      {v3 ? (
        <article className="paper">
          <StatusBadge status={v3.status} />
          <MarkdownBody source={v3.body} skipTitle />
        </article>
      ) : null}

      {v2 ? (
        <article className="paper">
          <h2>Supporting V2 framework</h2>
          <StatusBadge status={v2.status} />
          <MarkdownBody source={v2.body} skipTitle />
        </article>
      ) : null}
    </div>
  );
}

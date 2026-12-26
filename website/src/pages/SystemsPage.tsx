import { useState, type CSSProperties } from "react";
import { MarkdownBody } from "../components/MarkdownBody";
import { Reveal } from "../components/Reveal";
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
  ["Perception", "The user can notice seams, rhythms, omissions, or scars. Perception does not rewrite."],
  ["Bounded Expression", "A single anchored claim with a narrow effect and immediate debt."],
  ["Relational Expression", "The claim operates through relationships, routes, or shared witness."],
  ["Domain", "A temporary field in which the user's interpretation is easier to sustain. Domains still require all five activation requirements."],
  ["Stewardship", "Responsibility for consequences across other people's lives. Stewardship is not sovereignty and does not occupy the Narrative Throne."],
] as const;

export function SystemsPage() {
  const v3 = getDoc("system-echo-axiom-v3-001");
  const v2 = getDoc("system-echo-axiom-v2-001");
  const [requirement, setRequirement] = useState(0);
  const [stage, setStage] = useState(0);

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Echo / Axiom V3</p>
        <h1>Activation, progression, and absolute restrictions</h1>
      </header>

      <Reveal>
        <section className="activation-stepper" aria-label="Five activation requirements">
          <h2>Five activation requirements</h2>
          <div
            className="stepper-rail"
            style={{ "--step": String((requirement + 1) / requirements.length) } as CSSProperties}
          >
            <span className="stepper-rail-fill" />
            {requirements.map(([name], index) => (
              <button
                key={name}
                type="button"
                className={index === requirement ? "stepper-node active" : "stepper-node"}
                aria-pressed={index === requirement}
                onClick={() => setRequirement(index)}
              >
                <span className="mono">0{index + 1}</span>
                <strong>{name}</strong>
              </button>
            ))}
          </div>
          <article className="stepper-detail" key={requirements[requirement][0]}>
            <p className="kicker mono">Activation step {requirement + 1} of 5</p>
            <h3>{requirements[requirement][0]}</h3>
            <p>{requirements[requirement][1]}</p>
          </article>
        </section>
      </Reveal>

      <Reveal delay={80}>
        <section className="activation-stepper" aria-label="Five-stage progression">
          <h2>Five-stage progression</h2>
          <div
            className="stepper-rail"
            style={{ "--step": String((stage + 1) / stages.length) } as CSSProperties}
          >
            <span className="stepper-rail-fill" />
            {stages.map(([name], index) => (
              <button
                key={name}
                type="button"
                className={index === stage ? "stepper-node active" : "stepper-node"}
                aria-pressed={index === stage}
                onClick={() => setStage(index)}
              >
                <span className="mono">{index + 1}</span>
                <strong>{name}</strong>
              </button>
            ))}
          </div>
          <article className="stepper-detail" key={stages[stage][0]}>
            <p className="kicker mono">Progression stage {stage + 1} of 5</p>
            <h3>{stages[stage][0]}</h3>
            <p>{stages[stage][1]}</p>
          </article>
        </section>
      </Reveal>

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

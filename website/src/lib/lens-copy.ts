import type { ContinuityLens } from "../components/lens-context";

export const LENS_COPY = {
  hero: {
    archive: "OFFICIAL CONTINUITY RECORD · CYCLE STABILIZED · THRONE STATUS: RESERVED",
    witness: "The Engine of Echoes turns. The Narrative Throne remains vacant.",
  },
  premiere: {
    archive:
      "INCIDENT REPORT — ANNEX 14: Routine acoustic variance logged under Vael Crown Civic Authority. No civilian loss verified.",
    witness:
      "When only the facts survive—without warmth, consent, or official recognition—what makes a life or a bond still real?",
  },
  vael: {
    archive:
      "MUNICIPAL STATUS: Stabilized District. Vael Crown transition complete. No Silent Bell anomalies on record.",
    witness:
      "OMITTED DISTRICT: Peeling interim stencils over chiseled Vael crowns. When the Silent Bell rings, sound itself is excised.",
  },
} as const;

export const SPOTLIGHT_LENS: Record<
  string,
  { archive: string; witness: string }
> = {
  "char-kuroh-prime-001": {
    archive:
      "CLASSIFICATION: Unregistered Seam-Anomaly. Containment advisory active. Left-knuckle Echo Scar logged as unauthorized activation.",
    witness:
      "A seam is not a flaw in the world. It is the place where someone refused to let a lie seal shut.",
  },
  "char-saelith-prime-001": {
    archive:
      "CLASSIFICATION: Stabilized Counterbeat Asset. Recognition Debt recorded as acceptable operational overhead.",
    witness:
      "I haven't lost the facts of you. — Every fact retained. Every trace of warmth collected as permanent Debt.",
  },
  "char-chronicler-prime-001": {
    archive:
      "TITLE: Custodian of Official Continuity. Preserves civilizational stability by pruning unsustainable branches.",
    witness:
      "The Chronicler cannot create truth. — Every edited continuity produces rejected alternatives that refuse to stay buried.",
  },
  "char-veyra-nul-prime-001": {
    archive:
      "CLASSIFICATION: Redacted Omission Vector. Existence unconfirmed in Annex 14 civil registry.",
    witness: "What a story excludes still shapes what remains. — Keeper of the Omitted Ledger.",
  },
  "char-orion-prime-001": {
    archive:
      "CLASSIFICATION: Route Anomaly. Horizon Cut logged as an unauthorized boundary breach.",
    witness:
      "A denied road remains a road if someone accepts what protection its boundary provided.",
  },
  "char-nyx-prime-001": {
    archive:
      "CLASSIFICATION: Embodied Witness Asset. Geographic injury reports sealed under Archive continuity.",
    witness: "Reality survives through relationships and choices.",
  },
  "char-riven-prime-001": {
    archive:
      "CLASSIFICATION: Abdicated Crown. Constructed legitimacy recorded as civil stabilization.",
    witness: "A constructed crown still collects its debt from the excluded.",
  },
};

export function lensText(
  lens: ContinuityLens,
  pair: { archive: string; witness: string },
) {
  return pair[lens];
}

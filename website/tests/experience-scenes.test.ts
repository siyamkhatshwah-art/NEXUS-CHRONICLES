import { describe, expect, it } from "vitest";
import {
  ECHO_RELICS,
  SCENE_META,
  SCENE_ORDER,
  WIPE_COMPLETION_THRESHOLD,
  computeWipeRatio,
  getRelic,
  nextScene,
} from "../src/lib/experience-scenes";

describe("Nexus Chronicles interactive graphic-novel experience", () => {
  it("defines all six stages in order with non-empty cursor prompts", () => {
    expect(SCENE_ORDER).toEqual([
      "liquid-wipe",
      "silhouette",
      "eyes-pedestal",
      "channel",
      "freefall",
      "shatter-finale",
    ]);
    for (const id of SCENE_ORDER) {
      expect(SCENE_META[id].cursorPrompt.length).toBeGreaterThan(0);
    }
    expect(SCENE_META["liquid-wipe"].cursorPrompt).toBe("HOLD & DRAG");
    expect(SCENE_META["eyes-pedestal"].cursorPrompt).toBe("CHOOSE ECHO");
    expect(SCENE_META.channel.cursorPrompt).toBe("HOLD TO SEAL");
    expect(SCENE_META.freefall.cursorPrompt).toBe("HOLD");
  });

  it("provides three distinct Nexus Chronicles Echo relics", () => {
    expect(ECHO_RELICS).toHaveLength(3);
    expect(getRelic("hairline").bearer).toBe("Kuroh");
    expect(getRelic("causality").bearer).toBe("Saelith");
    expect(getRelic("horizon").bearer).toBe("Orion");
  });

  it("advances scenes cleanly and clamps finale", () => {
    expect(nextScene("liquid-wipe")).toBe("silhouette");
    expect(nextScene("silhouette")).toBe("eyes-pedestal");
    expect(nextScene("eyes-pedestal")).toBe("channel");
    expect(nextScene("channel")).toBe("freefall");
    expect(nextScene("freefall")).toBe("shatter-finale");
    expect(nextScene("shatter-finale")).toBe("shatter-finale");
  });

  it("computes clamped liquid wipe ratios against threshold", () => {
    expect(computeWipeRatio(0, 240)).toBe(0);
    expect(computeWipeRatio(120, 240)).toBeCloseTo(0.5, 4);
    expect(computeWipeRatio(120, 240)).toBeGreaterThanOrEqual(WIPE_COMPLETION_THRESHOLD);
    expect(computeWipeRatio(500, 240)).toBe(1);
    expect(computeWipeRatio(10, 0)).toBe(0);
  });
});

import { describe, expect, it } from "vitest";
import {
  HOLD_RATIO,
  SANCTUM_CHAMBER_COUNT,
  TRAVEL_RATIO,
  evaluateSanctumCamera,
  scrollTargetForChamber,
} from "../src/lib/sanctum-pacing";

describe("Archive Sanctum scroll pacing (70% travel / 30% hold)", () => {
  it("uses 70% travel and 30% hold constants", () => {
    expect(TRAVEL_RATIO).toBeCloseTo(0.7, 5);
    expect(HOLD_RATIO).toBeCloseTo(0.3, 5);
    expect(SANCTUM_CHAMBER_COUNT).toBe(4);
  });

  it("starts settled on Chamber 0 and ends settled on Chamber 3", () => {
    const start = evaluateSanctumCamera(0);
    expect(start.activeChamber).toBe(0);
    expect(start.phase).toBe("hold");
    expect(start.cameraDepth).toBe(0);

    const end = evaluateSanctumCamera(1);
    expect(end.activeChamber).toBe(3);
    expect(end.phase).toBe("hold");
    expect(end.cameraDepth).toBe(3);
  });

  it("travels smoothly during the first 70% of each segment and holds for the last 30%", () => {
    const transitions = SANCTUM_CHAMBER_COUNT - 1;
    for (let seg = 0; seg < transitions; seg += 1) {
      const midTravel = (seg + 0.35) / transitions;
      const travelState = evaluateSanctumCamera(midTravel);
      expect(travelState.phase).toBe("travel");
      expect(travelState.cameraDepth).toBeGreaterThan(seg);
      expect(travelState.cameraDepth).toBeLessThan(seg + 1);

      const earlyHold = (seg + 0.72) / transitions;
      const lateHold = (seg + 0.96) / transitions;
      const holdA = evaluateSanctumCamera(earlyHold);
      const holdB = evaluateSanctumCamera(lateHold);
      expect(holdA.phase).toBe("hold");
      expect(holdB.phase).toBe("hold");
      expect(holdA.cameraDepth).toBe(seg + 1);
      expect(holdB.cameraDepth).toBe(seg + 1);
      expect(holdA.activeChamber).toBe(seg + 1);
      expect(holdB.activeChamber).toBe(seg + 1);
    }
  });

  it("computes scroll targets that settle inside each chamber hold zone", () => {
    for (let i = 0; i < SANCTUM_CHAMBER_COUNT; i += 1) {
      const target = scrollTargetForChamber(i);
      const state = evaluateSanctumCamera(target);
      expect(state.phase).toBe("hold");
      expect(state.activeChamber).toBe(i);
      expect(state.cameraDepth).toBe(i);
    }
  });

  it("clamps invalid progress safely", () => {
    expect(evaluateSanctumCamera(-1).activeChamber).toBe(0);
    expect(evaluateSanctumCamera(5).activeChamber).toBe(3);
    expect(evaluateSanctumCamera(Number.NaN).activeChamber).toBe(0);
  });
});

export const SANCTUM_CHAMBER_COUNT = 4;
export const TRAVEL_RATIO = 0.7;
export const HOLD_RATIO = 0.3;

export type SanctumCameraState = {
  /** Normalized scroll progress clamped to [0, 1]. */
  progress: number;
  /** Index of the currently focal chamber (0..chamberCount - 1). */
  activeChamber: number;
  /** Transition segment index (0..chamberCount - 2). */
  segmentIndex: number;
  /** Local progress inside the current segment [0, 1]. */
  segmentProgress: number;
  /** Smooth eased travel fraction [0, 1] across the 70% travel window; stays 1 during 30% hold. */
  travelProgress: number;
  /** Whether the camera is currently traveling or holding still on a chamber. */
  phase: "travel" | "hold";
  /** Continuous virtual camera depth in chamber units [0, chamberCount - 1]. */
  cameraDepth: number;
};

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Maps normalized vertical scroll progress [0, 1] into chamber-by-chamber
 * 3D camera motion with 70% travel / 30% hold pacing per chamber transition.
 *
 * At progress === 0, the camera starts settled on Chamber 0 ("hold").
 * Across each transition segment k (0..chamberCount - 2):
 *  - [0, 0.70): camera travels smoothly from chamber k to chamber k + 1.
 *  - [0.70, 1]: camera holds still on chamber k + 1 so lore and depth layers settle.
 */
export function evaluateSanctumCamera(
  rawProgress: number,
  chamberCount = SANCTUM_CHAMBER_COUNT,
): SanctumCameraState {
  const count = Math.max(2, Math.floor(chamberCount));
  const transitions = count - 1;
  const progress = clamp01(rawProgress);

  if (progress === 0) {
    return {
      progress: 0,
      activeChamber: 0,
      segmentIndex: 0,
      segmentProgress: 0,
      travelProgress: 0,
      phase: "hold",
      cameraDepth: 0,
    };
  }

  if (progress >= 1) {
    return {
      progress: 1,
      activeChamber: count - 1,
      segmentIndex: transitions - 1,
      segmentProgress: 1,
      travelProgress: 1,
      phase: "hold",
      cameraDepth: transitions,
    };
  }

  const scaled = progress * transitions;
  const segmentIndex = Math.min(transitions - 1, Math.floor(scaled));
  const segmentProgress = scaled - segmentIndex;

  if (segmentProgress < TRAVEL_RATIO) {
    const travelProgress = easeInOutCubic(segmentProgress / TRAVEL_RATIO);
    const cameraDepth = segmentIndex + travelProgress;
    const activeChamber = travelProgress >= 0.5 ? segmentIndex + 1 : segmentIndex;
    return {
      progress,
      activeChamber,
      segmentIndex,
      segmentProgress,
      travelProgress,
      phase: "travel",
      cameraDepth,
    };
  }

  return {
    progress,
    activeChamber: segmentIndex + 1,
    segmentIndex,
    segmentProgress,
    travelProgress: 1,
    phase: "hold",
    cameraDepth: segmentIndex + 1,
  };
}

/**
 * Returns a normalized scroll progress target inside the settled hold zone
 * of the requested chamber index.
 */
export function scrollTargetForChamber(
  chamberIndex: number,
  chamberCount = SANCTUM_CHAMBER_COUNT,
): number {
  const count = Math.max(2, Math.floor(chamberCount));
  const clamped = Math.max(0, Math.min(count - 1, Math.floor(chamberIndex)));
  if (clamped === 0) return 0;
  const transitions = count - 1;
  const segmentStart = (clamped - 1) / transitions;
  // Land cleanly inside the 30% hold window (at 85% of the transition segment)
  return clamp01(segmentStart + 0.85 / transitions);
}

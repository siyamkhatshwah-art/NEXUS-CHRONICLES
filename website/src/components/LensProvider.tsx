import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useReducedMotion } from "../lib/motion";
import { LensContext, type ContinuityLens } from "./lens-context";

export function LensProvider({ children }: { children: ReactNode }) {
  const [lens, setLensState] = useState<ContinuityLens>("witness");
  const [sweep, setSweep] = useState(false);
  const reduced = useReducedMotion();

  const setLens = useCallback(
    (next: ContinuityLens) => {
      setLensState(next);
      if (!reduced) {
        setSweep(true);
        window.setTimeout(() => setSweep(false), 350);
      }
    },
    [reduced],
  );

  const toggleLens = useCallback(() => {
    setLens(lens === "witness" ? "archive" : "witness");
  }, [lens, setLens]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "l" || event.key === "L") toggleLens();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleLens]);

  const value = useMemo(
    () => ({ lens, setLens, toggleLens }),
    [lens, setLens, toggleLens],
  );

  return (
    <LensContext.Provider value={value}>
      {children}
      {sweep ? <div className="lens-sweep" aria-hidden="true" /> : null}
    </LensContext.Provider>
  );
}

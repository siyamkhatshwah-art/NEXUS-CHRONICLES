import { createContext, useContext } from "react";

export type ContinuityLens = "archive" | "witness";

export type LensContextValue = {
  lens: ContinuityLens;
  setLens: (lens: ContinuityLens) => void;
  toggleLens: () => void;
};

export const LensContext = createContext<LensContextValue | null>(null);

export function useLens() {
  const ctx = useContext(LensContext);
  if (!ctx) throw new Error("useLens must be used within LensProvider");
  return ctx;
}

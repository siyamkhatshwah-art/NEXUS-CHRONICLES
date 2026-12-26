import { createContext, useContext } from "react";
import type { MediaAsset } from "../lib/media";

export type LightboxContextValue = {
  open: (asset: MediaAsset) => void;
};

export const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useLightbox must be used within LightboxProvider");
  return ctx;
}

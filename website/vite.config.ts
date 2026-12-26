import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function normalizeBase(value: string | undefined): string {
  if (!value || value === "/") return "/";
  return value.endsWith("/") ? value : `${value}/`;
}

export default defineConfig({
  base: normalizeBase(process.env.VITE_BASE_PATH || "/"),
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 4173,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});

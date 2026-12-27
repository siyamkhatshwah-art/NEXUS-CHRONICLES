import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { readWitnessSession, WITNESS_EVENT, type WitnessSession } from "../lib/witness-pass";
import { LensProvider } from "./LensProvider";
import { useLens } from "./lens-context";
import { LightboxProvider } from "./Lightbox";
import { ScrollProgress } from "./ScrollProgress";
import { SlidingPills } from "./SlidingPills";
import { SupportLink } from "./SupportLink";

const links = [
  ["/", "Portal"],
  ["/characters", "Characters"],
  ["/worlds", "Worlds & Factions"],
  ["/timeline", "Chronology"],
  ["/systems", "Echo / Axiom"],
  ["/archive", "Archive"],
  ["/story", "Story"],
  ["/chapter-0", "Chapter 0"],
  ["/experience", "Experience"],
  ["/trailers", "Trailers"],
  ["/login", "Witness Pass"],
] as const;

function LensToggle() {
  const { lens, setLens } = useLens();
  return (
    <div className="lens-cluster">
      <div className="lens-toggle" role="group" aria-label="Continuity lens">
        <button
          type="button"
          className={lens === "archive" ? "active" : ""}
          aria-pressed={lens === "archive"}
          onClick={() => setLens("archive")}
        >
          Archive View
        </button>
        <button
          type="button"
          className={lens === "witness" ? "active" : ""}
          aria-pressed={lens === "witness"}
          onClick={() => setLens("witness")}
        >
          Witness View
        </button>
      </div>
      <p className="lens-hint mono">Press L to shift continuity lens</p>
    </div>
  );
}

export function Layout() {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState<WitnessSession | null>(null);
  const location = useLocation();
  const home = location.pathname === "/";

  useEffect(() => {
    const sync = () => setSession(readWitnessSession());
    sync();
    window.addEventListener(WITNESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(WITNESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <LensProvider>
      <LightboxProvider>
        <div className="shell">
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <header className="topbar">
            <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
              <span className="brand-mark">NC</span>
              <span>
                <strong>Nexus Chronicles</strong>
                <em>Official Franchise Portal</em>
              </span>
            </NavLink>
            <button
              className="nav-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen((value) => !value)}
            >
              Menu
            </button>
            <LensToggle />
            <SlidingPills id="site-nav" className={open ? "nav open" : "nav"} activeKey={location.pathname}>
              {links.map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  onClick={() => setOpen(false)}
                >
                  {to === "/login" && session ? session.callsign : label}
                </NavLink>
              ))}
            </SlidingPills>
            <SupportLink className="support-cta">Support</SupportLink>
            <ScrollProgress />
          </header>
          <main id="main" className={home ? "main main-home" : "main"}>
            <div key={location.pathname} className="route-stage">
              <Outlet />
            </div>
          </main>
          <footer className="footer">
            <div className="footer-copy">
              <p>NEXUS CHRONICLES. The Narrative Throne remains vacant.</p>
              <p className="footer-colophon">
                Continuity records and production notes live in the Archive.
              </p>
            </div>
            <div className="footer-links">
              <NavLink className="footer-support" to="/press">
                Press kit
              </NavLink>
              <SupportLink className="footer-support">Support on Ko-fi</SupportLink>
            </div>
          </footer>
        </div>
      </LightboxProvider>
    </LensProvider>
  );
}

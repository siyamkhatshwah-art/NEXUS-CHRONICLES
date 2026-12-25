import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { LightboxProvider } from "./Lightbox";
import { ScrollProgress } from "./ScrollProgress";
import { SlidingPills } from "./SlidingPills";

const links = [
  ["/", "Portal"],
  ["/characters", "Characters"],
  ["/worlds", "Worlds & Factions"],
  ["/timeline", "Chronology"],
  ["/systems", "Echo / Axiom"],
  ["/archive", "Archive"],
  ["/story", "Story"],
  ["/trailers", "Trailers"],
] as const;

export function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const home = location.pathname === "/";

  return (
    <LightboxProvider>
      <div className="shell">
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
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
          <SlidingPills className={open ? "nav open" : "nav"} activeKey={location.pathname}>
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </SlidingPills>
          <ScrollProgress />
        </header>
        <main className={home ? "main main-home" : "main"}>
          <div key={location.pathname} className="route-stage">
            <Outlet />
          </div>
        </main>
        <footer className="footer">
          <p>NEXUS CHRONICLES. The Narrative Throne remains vacant.</p>
          <p className="footer-colophon">
            Continuity records and production notes live in the Archive.
          </p>
        </footer>
      </div>
    </LightboxProvider>
  );
}

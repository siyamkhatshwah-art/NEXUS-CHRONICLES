import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { WitnessRain } from "../components/WitnessRain";
import { assetUrl } from "../lib/asset";
import { useReducedMotion } from "../lib/motion";
import {
  loginWitness,
  readWitnessSession,
  registerWitness,
  signOutWitness,
  WITNESS_EVENT,
  type WitnessSession,
} from "../lib/witness-pass";

const ART_WIDTH = 1280;
const ART_HEIGHT = 720;
const EYE_X = 412 / ART_WIDTH;
const EYE_Y = 142 / ART_HEIGHT;

type Mode = "login" | "register";

function coverPoint(
  viewW: number,
  viewH: number,
  posX: number,
  posY: number,
  pointX: number,
  pointY: number,
) {
  const scale = Math.max(viewW / ART_WIDTH, viewH / ART_HEIGHT);
  const drawW = ART_WIDTH * scale;
  const drawH = ART_HEIGHT * scale;
  const offsetX = (viewW - drawW) * posX;
  const offsetY = (viewH - drawH) * posY;
  return {
    x: offsetX + pointX * drawW,
    y: offsetY + pointY * drawH,
  };
}

export function WitnessPassPage() {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<Mode>("login");
  const [session, setSession] = useState<WitnessSession | null>(() =>
    typeof window === "undefined" ? null : readWitnessSession(),
  );
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [viewport, setViewport] = useState({ w: 1280, h: 720, mobile: false });

  useEffect(() => {
    const previous = document.title;
    document.title = "Witness Pass — NEXUS CHRONICLES";
    const sync = () => setSession(readWitnessSession());
    window.addEventListener(WITNESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      document.title = previous;
      window.removeEventListener(WITNESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    const sync = () =>
      setViewport({
        w: window.innerWidth,
        h: window.innerHeight,
        mobile: window.innerWidth <= 760,
      });
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const artPosition = viewport.mobile ? { x: 0.32, y: 0.16 } : { x: 0.34, y: 0.28 };
  const eye = useMemo(
    () => coverPoint(viewport.w, viewport.h, artPosition.x, artPosition.y, EYE_X, EYE_Y),
    [viewport, artPosition.x, artPosition.y],
  );

  async function onLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    const result = await loginWitness({
      callsign: String(data.get("username") || ""),
      password: String(data.get("password") || ""),
    });
    setBusy(false);
    if (!result.ok) {
      setNote(result.error);
      return;
    }
    setSession(result.session);
    setNote("");
  }

  async function onRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    const result = await registerWitness({
      name: String(data.get("name") || ""),
      callsign: String(data.get("username") || ""),
      password: String(data.get("password") || ""),
    });
    setBusy(false);
    if (!result.ok) {
      setNote(result.error);
      return;
    }
    setSession(result.session);
    setNote("");
  }

  function switchMode(next: Mode) {
    setMode(next);
    setNote("");
  }

  return (
    <main className="witness-pass" data-mode={mode}>
      <div className="witness-stage" aria-hidden="true">
        <div className="witness-art-wrap">
          <img
            className="witness-art"
            src={assetUrl("media/char-kuroh.webp")}
            alt=""
            style={{ objectPosition: `${artPosition.x * 100}% ${artPosition.y * 100}%` }}
          />
          <span className="witness-eye" style={{ left: eye.x, top: eye.y }} />
        </div>
        <div className="witness-shade" />
        <WitnessRain reduced={reduced} />
      </div>

      <Link className="witness-brand" to="/">
        NEXUS CHRONICLES
      </Link>
      <Link className="witness-return" to="/">
        Return to portal
      </Link>

      <section className="witness-card">
        {session ? (
          <div className="witness-signed">
            <p className="witness-kicker">Witness Pass</p>
            <h1>{session.name}</h1>
            <p className="witness-callsign">{session.callsign}</p>
            <p className="witness-local">
              This pass is stored only in this browser. The rest of the portal stays public.
            </p>
            <div className="witness-actions">
              <Link className="witness-btn btn-trace" to="/">
                Return to portal
              </Link>
              <button
                className="witness-signout"
                type="button"
                onClick={() => {
                  signOutWitness();
                  setSession(null);
                  setMode("login");
                }}
              >
                Sign out
              </button>
            </div>
          </div>
        ) : (
          <div key={mode} className="witness-form-stage">
            <h1>{mode === "register" ? "Register" : "Login"}</h1>
            <p className="witness-kicker">Witness Pass</p>
            <span className="witness-mode-seam" aria-hidden="true" />

            {mode === "login" ? (
              <form key="login" onSubmit={(event) => void onLogin(event)}>
                <label htmlFor="login-user">Username</label>
                <input
                  id="login-user"
                  name="username"
                  autoComplete="username"
                  placeholder="Witness callsign"
                  required
                />
                <label htmlFor="login-pass">Password</label>
                <input
                  id="login-pass"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  required
                />
                <button className="witness-btn btn-trace" type="submit" disabled={busy}>
                  Login
                </button>
              </form>
            ) : (
              <form key="register" onSubmit={(event) => void onRegister(event)}>
                <label htmlFor="reg-name">Full Name</label>
                <input
                  id="reg-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
                <label htmlFor="reg-user">Username</label>
                <input
                  id="reg-user"
                  name="username"
                  autoComplete="username"
                  placeholder="Witness callsign"
                  required
                />
                <label htmlFor="reg-pass">Password</label>
                <input
                  id="reg-pass"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  required
                />
                <button className="witness-btn btn-trace" type="submit" disabled={busy}>
                  Create
                </button>
              </form>
            )}

            <p className="witness-switch">
              {mode === "login" ? (
                <>
                  Don&apos;t have an account?{" "}
                  <button type="button" onClick={() => switchMode("register")}>
                    Register
                  </button>
                </>
              ) : (
                <>
                  Already witnessed?{" "}
                  <button type="button" onClick={() => switchMode("login")}>
                    Login
                  </button>
                </>
              )}
            </p>
            <p className="witness-note" role="status">
              {note}
            </p>
            <p className="witness-local">
              Witness Pass stays on this device. It does not lock the public portal.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

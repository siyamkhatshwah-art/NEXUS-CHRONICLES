import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="page">
      <p className="kicker mono">Record missing</p>
      <h1>This page is not in the archive</h1>
      <p>The portal has no entry for that address. The public record is still open.</p>
      <p>
        <Link to="/">Return to the portal</Link>
        {" · "}
        <Link to="/archive">Open the archive</Link>
      </p>
    </div>
  );
}

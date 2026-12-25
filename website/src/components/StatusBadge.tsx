import { statusLabel } from "../lib/lore";

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`badge badge-${status.replace(/[^a-z0-9-]/gi, "-")}`}>
      {statusLabel(status)}
    </span>
  );
}

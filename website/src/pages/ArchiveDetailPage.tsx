import { Link, useParams } from "react-router-dom";
import { MarkdownBody } from "../components/MarkdownBody";
import { StatusBadge } from "../components/StatusBadge";
import { getDoc } from "../lib/lore";

export function ArchiveDetailPage() {
  const { id } = useParams();
  const doc = id ? getDoc(id) : undefined;
  if (!doc) {
    return (
      <div className="page">
        <h1>Record not found</h1>
        <Link to="/archive">Return to archive</Link>
      </div>
    );
  }
  return (
    <div className="page">
      <p className="kicker mono">
        {doc.path} · {doc.id}
      </p>
      <StatusBadge status={doc.status} />
      <h1>{doc.title}</h1>
      <MarkdownBody source={doc.body} skipTitle />
    </div>
  );
}

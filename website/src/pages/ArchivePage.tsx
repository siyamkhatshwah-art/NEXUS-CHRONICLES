import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import { lore, searchDocs } from "../lib/lore";

const folders = [
  "all",
  "bible",
  "systems",
  "worlds",
  "factions",
  "characters",
  "chronology",
  "events",
  "story",
  "governance",
  "archive",
  "experimental",
];

export function ArchivePage() {
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState("all");
  const results = useMemo(() => searchDocs(query, folder), [query, folder]);
  const redactions = lore.documents.flatMap((doc) =>
    doc.redactions.map((redaction) => ({ doc, redaction })),
  );

  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Searchable lore archive</p>
        <h1>Full-text continuity search</h1>
      </header>
      <div className="toolbar">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Echo, Fracture, Kuroh, Throne…"
          aria-label="Search lore archive"
        />
        <select
          value={folder}
          onChange={(event) => setFolder(event.target.value)}
          aria-label="Filter archive by folder"
        >
          {folders.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <p className="mono">{results.length} records</p>
      <div className="stack">
        {results.slice(0, 40).map((doc) => (
          <Link key={doc.id} className="result" to={`/archive/${doc.id}`}>
            <StatusBadge status={doc.status} />
            <h3>{doc.title}</h3>
            <p>{doc.excerpt}</p>
            <span className="mono">
              {doc.id} · {doc.path}
            </span>
          </Link>
        ))}
      </div>
      {results.length > 40 ? (
        <p>Showing the first 40 matches. Narrow the search to inspect the rest.</p>
      ) : null}

      <section>
        <h2>Controlled redactions</h2>
        <p>These blocks are indexed from repository Markdown. Open a record to inspect provenance.</p>
        <div className="stack">
          {redactions.map(({ doc, redaction }) => (
            <Link key={redaction.id} className="result" to={`/archive/${doc.id}`}>
              <span className="mono">{redaction.id}</span>
              <h3>{doc.title}</h3>
              <p>Provenance: {redaction.provenance}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

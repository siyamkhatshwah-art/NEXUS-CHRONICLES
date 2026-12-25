import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { StatusBadge } from "../components/StatusBadge";
import { useTilt } from "../hooks/useTilt";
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

function ArchiveResult({
  to,
  children,
  delay,
}: {
  to: string;
  children: ReactNode;
  delay: number;
}) {
  const tilt = useTilt<HTMLAnchorElement>();
  return (
    <Reveal delay={delay}>
      <Link className="result tilt-card" to={to} {...tilt}>
        {children}
      </Link>
    </Reveal>
  );
}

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
        <p className="mono">
          {lore.stats.documents} indexed documents · {lore.stats.characters} character files · {lore.stats.events} registered events · {lore.stats.redactions} controlled redactions
        </p>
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
        {results.slice(0, 40).map((doc, index) => (
          <ArchiveResult key={doc.id} to={`/archive/${doc.id}`} delay={Math.min(index, 8) * 35}>
            <StatusBadge status={doc.status} />
            <h3>{doc.title}</h3>
            <p>{doc.excerpt}</p>
            <span className="mono">
              {doc.id} · {doc.path}
            </span>
          </ArchiveResult>
        ))}
      </div>
      {results.length > 40 ? (
        <p>Showing the first 40 matches. Narrow the search to inspect the rest.</p>
      ) : null}

      <section>
        <h2>Controlled redactions</h2>
        <p>These blocks are indexed from repository Markdown. Open a record to inspect provenance.</p>
        <div className="stack">
          {redactions.map(({ doc, redaction }, index) => (
            <ArchiveResult
              key={redaction.id}
              to={`/archive/${doc.id}`}
              delay={index * 40}
            >
              <span className="mono">{redaction.id}</span>
              <h3>{doc.title}</h3>
              <p>Provenance: {redaction.provenance}</p>
            </ArchiveResult>
          ))}
        </div>
      </section>
    </div>
  );
}

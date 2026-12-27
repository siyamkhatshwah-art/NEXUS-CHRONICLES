import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { getDoc } from "../lib/lore";
import { useReducedMotion } from "../lib/motion";
import { useLens } from "./lens-context";

const REDACTION =
  /:::redaction\s+id="([^"]+)"\s+provenance="([^"]+)"\s*\n([\s\S]*?)\n:::/g;

function renderInline(text: string) {
  const cleaned = text
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/`/g, "");
  const parts: Array<string | { id: string } | { href: string; label: string }> = [];
  const regex = /\[\[([^\]]+)\]\]|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(cleaned))) {
    if (match.index > last) parts.push(cleaned.slice(last, match.index));
    if (match[1]) parts.push({ id: match[1] });
    else parts.push({ href: match[3], label: match[2] });
    last = match.index + match[0].length;
  }
  if (last < cleaned.length) parts.push(cleaned.slice(last));
  return parts.map((part, index) => {
    if (typeof part === "string") {
      return <span key={index}>{part}</span>;
    }
    if ("href" in part) {
      return (
        <a key={index} href={part.href} target="_blank" rel="noopener noreferrer">
          {part.label}
        </a>
      );
    }
    const target = getDoc(part.id);
    if (!target) {
      return (
        <code key={index} className="mono">
          {part.id}
        </code>
      );
    }
    return (
      <Link key={index} to={`/archive/${target.id}`}>
        {target.title}
      </Link>
    );
  });
}

function parseTable(lines: string[]) {
  const rows = lines
    .filter((line) => !/^\|\s*-+/.test(line.replace(/\|/g, "|")))
    .filter((line) => !/^\|?\s*:?-{3,}/.test(line))
    .map((line) =>
      line
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((cell) => cell.trim()),
    )
    .filter((row) => row.some((cell) => cell && !/^-+$/.test(cell)));
  return rows;
}

function Block({ text, skipTitle = false }: { text: string; skipTitle?: boolean }) {
  const lines = text.split("\n");
  const elements: ReactNode[] = [];
  let list: string[] = [];
  let listKind: "ul" | "ol" = "ul";
  let table: string[] = [];
  let skippedTitle = !skipTitle;

  const flushList = () => {
    if (!list.length) return;
    const items = list.map((item, i) => <li key={i}>{renderInline(item)}</li>);
    elements.push(
      listKind === "ol" ? (
        <ol key={`list-${elements.length}`}>{items}</ol>
      ) : (
        <ul key={`list-${elements.length}`}>{items}</ul>
      ),
    );
    list = [];
  };

  const flushTable = () => {
    if (!table.length) return;
    const rows = parseTable(table);
    if (rows.length) {
      const [head, ...body] = rows;
      elements.push(
        <div className="table-wrap" key={`table-${elements.length}`}>
          <table>
            <thead>
              <tr>
                {head.map((cell, i) => (
                  <th key={i}>{renderInline(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>{renderInline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
    }
    table = [];
  };

  for (const line of lines) {
    if (line.startsWith("|")) {
      flushList();
      table.push(line);
      continue;
    }
    flushTable();
    if (/^\s*[-*]\s+/.test(line)) {
      if (listKind !== "ul") flushList();
      listKind = "ul";
      list.push(line.replace(/^\s*[-*]\s+/, ""));
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      if (listKind !== "ol") flushList();
      listKind = "ol";
      list.push(line.replace(/^\s*\d+\.\s+/, ""));
      continue;
    }
    flushList();
    if (!line.trim() || line.trim() === "---") continue;
    if (line.startsWith("# ")) {
      if (!skippedTitle) {
        skippedTitle = true;
        continue;
      }
      elements.push(<h1 key={elements.length}>{renderInline(line.slice(2))}</h1>);
    } else if (line.startsWith("## ")) {
      elements.push(<h2 key={elements.length}>{renderInline(line.slice(3))}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={elements.length}>{renderInline(line.slice(4))}</h3>);
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={elements.length}>{renderInline(line.slice(2))}</blockquote>,
      );
    } else {
      elements.push(<p key={elements.length}>{renderInline(line)}</p>);
    }
  }
  flushList();
  flushTable();
  return <>{elements}</>;
}

function RedactionBlock({
  id,
  provenance,
  body,
  fan = false,
}: {
  id: string;
  provenance: string;
  body: string;
  fan?: boolean;
}) {
  const reduced = useReducedMotion();
  const { lens } = useLens();
  const [phase, setPhase] = useState<"sealed" | "revealing" | "open" | "resealing">(
    lens === "witness" ? "open" : "sealed",
  );

  useEffect(() => {
    setPhase(lens === "witness" ? "open" : "sealed");
  }, [lens]);
  const open = phase === "open" || phase === "resealing";

  const toggle = () => {
    if (phase === "revealing" || phase === "resealing") return;
    if (phase === "open") {
      if (reduced) {
        setPhase("sealed");
        return;
      }
      setPhase("resealing");
      window.setTimeout(() => setPhase("sealed"), 520);
      return;
    }
    if (reduced) {
      setPhase("open");
      return;
    }
    setPhase("revealing");
    window.setTimeout(() => setPhase("open"), 640);
  };

  const label =
    phase === "open"
      ? "Reseal redaction"
      : phase === "revealing"
        ? "Declassifying…"
        : phase === "resealing"
          ? "Resealing…"
          : "Inspect redaction";

  return (
    <aside className={`redaction ${phase}`} data-redaction={id}>
      <div className="redaction-bar">
        {fan ? <span className="mono">Sealed record</span> : <span className="mono">{id}</span>}
        <button type="button" onClick={toggle}>
          {label}
        </button>
      </div>
      <span className="redaction-sweep" aria-hidden="true" />
      {open ? (
        <div className="redaction-body">
          {fan ? null : <p className="provenance mono">Provenance: {provenance}</p>}
          <Block text={body} />
        </div>
      ) : (
        <p className="redaction-mask">
          {lens === "archive"
            ? "[REDACTED BY ARCHIVE CONTINUITY ORDER]"
            : "CLASSIFIED CONTINUITY — toggle to inspect"}
        </p>
      )}
    </aside>
  );
}

export function InlineMarkdown({ text }: { text: string }) {
  return <>{renderInline(text)}</>;
}

export function MarkdownBody({
  source,
  skipTitle = false,
  fan = false,
}: {
  source: string;
  skipTitle?: boolean;
  fan?: boolean;
}) {
  const chunks = useMemo(() => {
    const result: Array<
      | { kind: "text"; text: string }
      | { kind: "redaction"; id: string; provenance: string; body: string }
    > = [];
    let last = 0;
    const regex = new RegExp(REDACTION);
    let match: RegExpExecArray | null;
    while ((match = regex.exec(source))) {
      if (match.index > last) {
        result.push({ kind: "text", text: source.slice(last, match.index) });
      }
      result.push({
        kind: "redaction",
        id: match[1],
        provenance: match[2],
        body: match[3].trim(),
      });
      last = match.index + match[0].length;
    }
    if (last < source.length) result.push({ kind: "text", text: source.slice(last) });
    return result;
  }, [source]);

  return (
    <div className="markdown">
      {chunks.map((chunk, index) =>
        chunk.kind === "text" ? (
          <Block key={index} text={chunk.text} skipTitle={skipTitle && index === 0} />
        ) : (
          <RedactionBlock
            key={chunk.id}
            id={chunk.id}
            provenance={chunk.provenance}
            body={chunk.body}
            fan={fan}
          />
        ),
      )}
    </div>
  );
}

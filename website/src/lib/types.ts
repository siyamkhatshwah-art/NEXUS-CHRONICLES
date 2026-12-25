export type Redaction = {
  id: string;
  provenance: string;
  body: string;
};

export type LoreDocument = {
  id: string;
  path: string;
  folder: string;
  title: string;
  type: string;
  status: string;
  era: string | null;
  eraId: string | null;
  body: string;
  excerpt: string;
  searchText: string;
  refs: string[];
  redactions: Redaction[];
};

export type LoreIndex = {
  generatedAt: string;
  sourceRoot: string;
  stats: {
    documents: number;
    characters: number;
    worlds: number;
    factions: number;
    events: number;
    eras: number;
    redactions: number;
  };
  documents: LoreDocument[];
};

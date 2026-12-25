export type MediaAsset = {
  id: string;
  src: string;
  title: string;
  caption: string;
  canonId: string;
};

export const MEDIA = {
  heroPosterJpg: "/media/hero-poster.jpg",
  heroPosterWebp: "/media/hero-poster.webp",
  heroLoop: "/media/hero-loop.mp4",
  heroReelAudio: "/media/hero-reel-audio.mp4",
  premiereTeaser: "/media/s3-premiere-teaser.mp4",
  kuroh: {
    id: "media-char-kuroh",
    src: "/media/char-kuroh.webp",
    title: "Kuroh — The Fractured One",
    caption:
      "Key visual. Kuroh holds a living seam of light above a rain-dark city. Presentation art for the prime dossier.",
    canonId: "char-kuroh-prime-001",
  },
  saelith: {
    id: "media-char-saelith",
    src: "/media/char-saelith.webp",
    title: "Saelith — The Silent Flame",
    caption:
      "Key visual. Saelith stands inside concentric causal rings. Presentation art for the prime dossier.",
    canonId: "char-saelith-prime-001",
  },
  orion: {
    id: "media-char-orion",
    src: "/media/char-orion.webp",
    title: "Orion — Horizon Navigator",
    caption:
      "Key visual. Orion charts a forbidden route beyond the mapped horizon. Presentation art for the prime dossier.",
    canonId: "char-orion-prime-001",
  },
  nyx: {
    id: "media-char-nyx",
    src: "/media/char-nyx.webp",
    title: "Nyx — Embodied Reality Witness",
    caption:
      "Key visual. Nyx stands as a finite witness inside an omitted district. Presentation art for the prime dossier.",
    canonId: "char-nyx-prime-001",
  },
  veyra: {
    id: "media-char-veyra-nul",
    src: "/media/char-veyra-nul.webp",
    title: "Veyra Nul — Margin Catalyst",
    caption:
      "Key visual. Veyra Nul occupies the scraped margin of an official record. Presentation art for the prime dossier.",
    canonId: "char-veyra-nul-prime-001",
  },
  chronicler: {
    id: "media-char-chronicler",
    src: "/media/char-chronicler.webp",
    title: "The Modern Chronicler — Institutional Antagonist",
    caption:
      "Key visual. The Chronicler edits continuity from an unlawful emergency protocol. Presentation art for the prime dossier.",
    canonId: "char-chronicler-prime-001",
  },
  riven: {
    id: "media-char-riven",
    src: "/media/char-riven.webp",
    title: "Riven — Abdicated Monarch",
    caption:
      "Key visual. Riven holds a constructed crown above Vael. Presentation art for the prime dossier.",
    canonId: "char-riven-prime-001",
  },
  archiveCitadel: {
    id: "media-world-archive-citadel",
    src: "/media/world-archive-citadel.webp",
    title: "Archive Ascendant Citadel",
    caption:
      "Monumental archive hall with suspended record tablets and a gold shaft of light. Environment showcase.",
    canonId: "faction-archive-001",
  },
  vaelDistrict: {
    id: "media-world-vael-district",
    src: "/media/world-vael-district.webp",
    title: "Vael and the Omitted District",
    caption:
      "Night cityscape of canals, bridges, and red lanterns. Environment showcase for Vael and omitted wards.",
    canonId: "faction-vael-provisional-001",
  },
  ep01: {
    id: "media-ep01-facts-of-you",
    src: "/media/ep01-facts-of-you.webp",
    title: "Season 3, Episode 1 — The Facts of You",
    caption:
      "Premiere still. Kuroh and Saelith face each other on a rain-wet bridge beneath fractured monoliths.",
    canonId: "story-s3-ep01-index-001",
  },
  heroPoster: {
    id: "media-hero-poster",
    src: "/media/hero-poster.webp",
    title: "Engine of Echoes and the vacant Narrative Throne",
    caption:
      "Poster frame from the looping teaser. The Narrative Throne remains vacant.",
    canonId: "bible-engine-of-echoes-001",
  },
} as const;

export const GALLERY: MediaAsset[] = [
  MEDIA.heroPoster,
  MEDIA.kuroh,
  MEDIA.saelith,
  MEDIA.orion,
  MEDIA.nyx,
  MEDIA.veyra,
  MEDIA.chronicler,
  MEDIA.riven,
  MEDIA.archiveCitadel,
  MEDIA.vaelDistrict,
  MEDIA.ep01,
];

export function characterArt(id: string): MediaAsset | undefined {
  const map: Record<string, MediaAsset> = {
    "char-kuroh-prime-001": MEDIA.kuroh,
    "char-saelith-prime-001": MEDIA.saelith,
    "char-orion-prime-001": MEDIA.orion,
    "char-nyx-prime-001": MEDIA.nyx,
    "char-veyra-nul-prime-001": MEDIA.veyra,
    "char-chronicler-prime-001": MEDIA.chronicler,
    "char-riven-prime-001": MEDIA.riven,
  };
  return map[id];
}

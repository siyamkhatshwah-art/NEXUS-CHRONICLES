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
  MEDIA.archiveCitadel,
  MEDIA.vaelDistrict,
  MEDIA.ep01,
];

export function characterArt(id: string): MediaAsset | undefined {
  if (id === "char-kuroh-prime-001") return MEDIA.kuroh;
  if (id === "char-saelith-prime-001") return MEDIA.saelith;
  return undefined;
}

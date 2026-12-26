import { assetUrl } from "./asset";

export type MediaAsset = {
  id: string;
  src: string;
  title: string;
  caption: string;
  canonId: string;
};

export const MEDIA = {
  heroPosterJpg: assetUrl("media/hero-poster.jpg"),
  heroPosterWebp: assetUrl("media/hero-poster.webp"),
  heroPoster4k: assetUrl("media/hero-poster-4k.webp"),
  heroThroneForeground: assetUrl("media/hero-throne-foreground.png"),
  heroLoop: assetUrl("media/hero-loop.mp4"),
  heroReelAudio: assetUrl("media/hero-reel-audio.mp4"),
  premiereTeaser: assetUrl("media/s3-premiere-teaser.mp4"),
  kuroh: {
    id: "media-char-kuroh",
    src: assetUrl("media/char-kuroh.webp"),
    title: "Kuroh — The Fractured One",
    caption:
      "Kuroh holds a living seam of light above a rain-dark city, listening for the fracture no ledger will admit.",
    canonId: "char-kuroh-prime-001",
  },
  saelith: {
    id: "media-char-saelith",
    src: assetUrl("media/char-saelith.webp"),
    title: "Saelith — The Silent Flame",
    caption:
      "Saelith stands inside concentric causal rings, hearing the rhythm of a consequence that has not yet resolved.",
    canonId: "char-saelith-prime-001",
  },
  orion: {
    id: "media-char-orion",
    src: assetUrl("media/char-orion.webp"),
    title: "Orion — Horizon Navigator",
    caption:
      "Orion charts a forbidden route past the mapped horizon, where every open road takes a safeguard with it.",
    canonId: "char-orion-prime-001",
  },
  nyx: {
    id: "media-char-nyx",
    src: assetUrl("media/char-nyx.webp"),
    title: "Nyx — Embodied Reality Witness",
    caption:
      "Nyx stands as a finite witness in an omitted district, where a wound to her body can crack the street itself.",
    canonId: "char-nyx-prime-001",
  },
  veyra: {
    id: "media-char-veyra-nul",
    src: assetUrl("media/char-veyra-nul.webp"),
    title: "Veyra Nul — Margin Catalyst",
    caption:
      "Veyra Nul waits in the scraped margin of an official record, still shaping the story that tried to erase her.",
    canonId: "char-veyra-nul-prime-001",
  },
  chronicler: {
    id: "media-char-chronicler",
    src: assetUrl("media/char-chronicler.webp"),
    title: "The Modern Chronicler — Institutional Antagonist",
    caption:
      "The Modern Chronicler edits continuity from an expired emergency protocol, choosing which truths remain dominant.",
    canonId: "char-chronicler-prime-001",
  },
  riven: {
    id: "media-char-riven",
    src: assetUrl("media/char-riven.webp"),
    title: "Riven — Abdicated Monarch",
    caption:
      "Riven holds a constructed crown above Vael, where a stabilizing lie still collects its debt from the excluded.",
    canonId: "char-riven-prime-001",
  },
  archiveCitadel: {
    id: "media-world-archive-citadel",
    src: assetUrl("media/world-archive-citadel.webp"),
    title: "Archive Ascendant Citadel",
    caption:
      "Monumental archive hall with suspended record tablets and a gold shaft of light. Environment showcase.",
    canonId: "faction-archive-001",
  },
  vaelDistrict: {
    id: "media-world-vael-district",
    src: assetUrl("media/world-vael-district.webp"),
    title: "Vael and the Omitted District",
    caption:
      "Night cityscape of canals, bridges, and red lanterns. Environment showcase for Vael and omitted wards.",
    canonId: "faction-vael-crown-001",
  },
  ep01: {
    id: "media-ep01-facts-of-you",
    src: assetUrl("media/ep01-facts-of-you.webp"),
    title: "Season 3, Episode 1 — The Facts of You",
    caption:
      "Premiere still. Kuroh and Saelith face each other on a rain-wet bridge beneath fractured monoliths.",
    canonId: "story-s3-ep01-index-001",
  },
  heroPoster: {
    id: "media-hero-poster",
    src: assetUrl("media/hero-poster-4k.webp"),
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

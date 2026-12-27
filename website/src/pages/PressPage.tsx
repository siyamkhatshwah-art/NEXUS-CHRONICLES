import { assetUrl } from "../lib/asset";

const PRESS_ITEMS = [
  {
    href: assetUrl("press-kit/Nexus-Chronicles-Pitch-Deck.pdf"),
    label: "Pitch Deck (PDF)",
    detail: "Ten-slide franchise pitch.",
  },
  {
    href: assetUrl("press-kit/Nexus-Chronicles-Pitch-Deck.pptx"),
    label: "Pitch Deck (PPTX)",
    detail: "Editable pitch deck.",
  },
  {
    href: assetUrl("press-kit/Nexus-Chronicles-S1E1-Pilot-Script.pdf"),
    label: "Season 1 Episode 1 Pilot Script (PDF)",
    detail: "The Sound Before Impact.",
  },
  {
    href: assetUrl("press-kit/Nexus-Chronicles-Concept-Teaser-60s.mp4"),
    label: "60-second concept sizzle reel (MP4)",
    detail: "Watch or download the concept teaser.",
  },
  {
    href: assetUrl("press-kit/Nexus-Chronicles-Ch1-Manga-Script.pdf"),
    label: "Chapter 1 manga script (PDF)",
    detail: "Panel breakdown, 12 pages / 49 panels.",
  },
  {
    href: assetUrl("press-kit/Nexus-Chronicles-Ch1-Manga-Script.md"),
    label: "Chapter 1 manga script (Markdown)",
    detail: "Editable source for the panel breakdown.",
  },
  {
    href: assetUrl("press-kit/Nexus-Chronicles-Dev-Budget-Schedule.pdf"),
    label: "Development budget and schedule (PDF)",
    detail: "Twelve-month plan in ZAR and USD.",
  },
  {
    href: assetUrl("press-kit/Nexus-Chronicles-Dev-Budget-Schedule.xlsx"),
    label: "Development budget and schedule (Excel)",
    detail: "Editable budget workbook.",
  },
] as const;

export function PressPage() {
  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker mono">Press and pitch kit</p>
        <h1>Materials for coverage and partners</h1>
        <p>
          Download the public pitch kit for NEXUS CHRONICLES: the franchise deck, scripts, concept
          reel, and development schedule.
        </p>
      </header>
      <div className="stack press-kit-list">
        {PRESS_ITEMS.map((item) => (
          <a
            key={item.href}
            className="card press-kit-card"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>{item.label}</h2>
            <p>{item.detail}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

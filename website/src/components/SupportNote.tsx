import { SupportLink } from "./SupportLink";

export function SupportNote({
  tone = "default",
}: {
  tone?: "default" | "experience";
}) {
  return (
    <p className={tone === "experience" ? "support-note support-note-experience" : "support-note"}>
      If this stayed with you, you can back independent South African sci-fantasy manga and
      animation on{" "}
      <SupportLink>Ko-fi</SupportLink>.
    </p>
  );
}

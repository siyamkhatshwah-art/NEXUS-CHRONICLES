import { describe, expect, it } from "vitest";
import { fanPlainText, toFanMarkdown } from "../src/lib/fan-copy";

describe("fan copy", () => {
  it("strips production notes and keeps story lines", () => {
    const source = [
      "# Riven",
      "",
      "## Canon Status",
      "**Roadmap-Aligned / Pending ZIP Merge.**",
      "",
      "## Role",
      "Named in the Generation One roster.",
      "",
      "> **Repository integration note.** pending final reconciliation with Siya's Season 2/3 ZIP packages",
      "",
      "Kuroh keeps **Saelith** in view.",
    ].join("\n");

    const fan = toFanMarkdown(source);
    expect(fan).toContain("Named in the Generation One roster.");
    expect(fan).toContain("Kuroh keeps **Saelith** in view.");
    expect(fan).not.toContain("Pending ZIP");
    expect(fan).not.toContain("Siya");
    expect(fanPlainText("Tracing the 42nd ticket leads **Kuroh** into *Census of Ghosts*.")).toBe(
      "Tracing the 42nd ticket leads Kuroh into Census of Ghosts.",
    );
    expect(
      fanPlainText("Orion's **pre-Fracture vessel (*The Uncounted*)** waits in the dark."),
    ).toBe("Orion's pre-Fracture vessel (The Uncounted) waits in the dark.");
    expect(toFanMarkdown("| ID | `faction-archive-001` |\n| Official name | Archive Ascendant |")).toBe(
      "| Official name | Archive Ascendant |",
    );
  });
});

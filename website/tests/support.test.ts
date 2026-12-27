import { describe, expect, it } from "vitest";
import { KOFI_URL } from "../src/lib/support";

describe("fan support", () => {
  it("points at the public Ko-fi page", () => {
    expect(KOFI_URL).toBe("https://ko-fi.com/siya184551");
  });
});

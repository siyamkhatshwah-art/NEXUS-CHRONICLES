import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/characters",
  "/worlds",
  "/timeline",
  "/systems",
  "/archive",
  "/story",
  "/story/s3-ep01",
];

async function assertImagesLoaded(page: import("@playwright/test").Page) {
  const images = page.locator("img");
  const count = await images.count();
  for (let i = 0; i < count; i += 1) {
    const loaded = await images.nth(i).evaluate(async (node: HTMLImageElement) => {
      if (!node.complete) {
        await node.decode().catch(() => undefined);
      }
      return node.complete && node.naturalWidth > 0;
    });
    expect(loaded).toBe(true);
  }
}

test("major routes render without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();
    await assertImagesLoaded(page);
  }

  expect(errors).toEqual([]);
});

test("homepage shows the core question and live stats", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: /who has the right to decide which version survives/i,
    }),
  ).toBeVisible();
  await expect(page.getByText("Indexed documents")).toBeVisible();
  await page.getByLabel("Live lore statistics").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-count='139']")).toHaveText("139");
});

test("hero video, images, and lightbox work", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  const video = page.locator("video.hero-video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("poster", "/media/hero-poster.jpg");
  await expect(page.locator("video.hero-video source")).toHaveAttribute(
    "src",
    "/media/hero-loop.mp4",
  );
  await expect(page.locator(".scroll-progress-bar")).toHaveCount(1);

  const images = page.locator("img");
  const count = await images.count();
  expect(count).toBeGreaterThan(4);
  await assertImagesLoaded(page);

  await page.getByRole("button", { name: /Kuroh — The Fractured One/i }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("char-kuroh-prime-001")).toBeVisible();
  await expect(dialog.getByRole("heading", { name: /Kuroh/i })).toBeVisible();
  await page.getByRole("button", { name: "Next artwork" }).click();
  await expect(dialog.getByRole("heading", { name: /Saelith/i })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("heading", { name: /Archive Ascendant Citadel/i })).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("heading", { name: /Saelith/i })).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  expect(errors).toEqual([]);
});

test("character search and status filter work", async ({ page }) => {
  await page.goto("/characters");
  await page.getByLabel("Search characters").fill("Riven");
  await expect(page.getByRole("heading", { name: /Riven/i })).toBeVisible();
  await page.getByLabel("Search characters").fill("");
  await page.getByLabel("Filter by canon status").selectOption("roadmap-aligned-pending");
  await expect(page.getByRole("heading", { name: /Riven/i })).toBeVisible();
});

test("archive search, faction explorer, and redaction toggle work", async ({ page }) => {
  await page.goto("/archive");
  await page.getByLabel("Search lore archive").fill("Silent Bell");
  await expect(page.getByText(/Silent Bell/i).first()).toBeVisible();

  await page.goto("/worlds");
  await page.getByRole("button", { name: "Witness Collective" }).click();
  await expect(page.getByText(/No single account should monopolize truth/i)).toBeVisible();

  await page.goto("/archive/event-silent-bell-001");
  await page.getByRole("button", { name: "Inspect redaction" }).click();
  await expect(page.getByText(/recurrent-anchor detection/i)).toBeVisible();
  await page.getByRole("button", { name: "Reseal redaction" }).click();
  await expect(page.getByText(/CLASSIFIED CONTINUITY/i)).toBeVisible();
});

test("story explorer shows Season 3 bookends", async ({ page }) => {
  await page.goto("/story");
  await expect(page.getByText("The Unwritten Testimony").first()).toBeVisible();
  await expect(page.getByText("The Facts of You").first()).toBeVisible();
  await expect(page.getByText("The Right to Remain").first()).toBeVisible();
});

test("story explorer surfaces Episode 1 with the Pre-ZIP Integration badge", async ({
  page,
}) => {
  await page.goto("/story");
  await expect(page.getByText("Pre-ZIP Integration").first()).toBeVisible();
  await page.getByRole("link", { name: "Open the Episode 1 package" }).click();
  await expect(page.getByRole("heading", { name: "The Facts of You" })).toBeVisible();
  await expect(page.getByText("Pre-ZIP Integration").first()).toBeVisible();
  await page.getByRole("tab", { name: "Screenplay" }).click();
  await expect(page.getByText(/EPISODE 01: "THE FACTS OF YOU"/i)).toBeVisible();
  await page.getByRole("tab", { name: "Audit log" }).click();
  await expect(page.getByRole("tab", { name: "Audit log" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("Echo/Axiom V3 stepper and reduced-motion fallback work", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/systems");
  const activation = page.getByRole("region", { name: "Five activation requirements" });
  await activation.getByRole("button", { name: /Witness/i }).click();
  await expect(activation.getByRole("heading", { name: "Witness" })).toBeVisible();
  await expect(
    activation.getByText("An independent witness or record must be able to register the claim."),
  ).toBeVisible();
  const progression = page.getByRole("region", { name: "Five-stage progression" });
  await progression.getByRole("button", { name: /Domain/i }).click();
  await expect(progression.getByRole("heading", { name: "Domain" })).toBeVisible();
  await expect(progression.getByText(/temporary field/i)).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-copy h1")).toBeVisible();
  await page.getByLabel("Live lore statistics").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-count='139']")).toHaveText("139");

  expect(errors).toEqual([]);
});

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
  "/trailers",
  "/press",
  "/chapter-0",
  "/overture",
  "/login",
  "/witness-pass",
];

const SEASON_THREE_TITLES = [
  "The Facts of You",
  "The Voices Under Glass",
  "No Single Witness",
  "The Road Without an Owner",
  "Veyra Nul",
  "The Silent Bell",
  "Terms of Restitution",
  "The Ship That Remembered",
  "A Crown Without a Name",
  "The Expired Mandate",
  "The Survivable Account",
  "The Right to Remain",
];

async function assertImagesLoaded(page: import("@playwright/test").Page) {
  const images = page.locator("img");
  const count = await images.count();
  for (let i = 0; i < count; i += 1) {
    const image = images.nth(i);
    const loaded = await image.evaluate(async (node: HTMLImageElement) => {
      node.loading = "eager";
      if (!node.complete) {
        await node.decode().catch(() => undefined);
      }
      return node.complete && node.naturalWidth > 0;
    });
    expect(loaded).toBe(true);
  }
}

test("major routes render without console errors", async ({ page }) => {
  test.setTimeout(60000);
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

test("homepage is a franchise portal without wiki chrome", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero-lockup")).toHaveText("NEXUS CHRONICLES");
  await expect(
    page.getByRole("heading", {
      name: /who has the right to decide which version survives/i,
    }),
  ).toBeVisible();
  await expect(page.getByText("Lore is indexed from repository Markdown")).toHaveCount(0);
  await expect(page.getByText("Continuity Archive")).toHaveCount(0);
  await expect(page.getByText("Indexed documents")).toHaveCount(0);
  await expect(page.getByLabel("Production status")).toContainText("EPISODE 1 LIVE");
  await expect(page.getByRole("heading", { name: "Signature Clashes" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Hairline and First Severance" })).toBeVisible();

  const premiere = page.locator(".premiere-bleed");
  const chapter = page.locator(".chapter-teaser");
  const gap = await premiere.evaluate((node, chapterNode) => {
    const premiereBox = node.getBoundingClientRect();
    const chapterBox = (chapterNode as HTMLElement).getBoundingClientRect();
    return chapterBox.top - premiereBox.bottom;
  }, await chapter.elementHandle());
  expect(gap).toBeLessThan(48);
  await expect(page.getByRole("link", { name: "Read Chapter 0" }).first()).toBeVisible();

  const favicon = await page.locator('link[rel="icon"]').getAttribute("href");
  expect(favicon).toBe("/favicon.svg");
  const faviconResponse = await page.request.get("/favicon.svg");
  expect(faviconResponse.ok()).toBe(true);
  expect(await faviconResponse.text()).toContain("<svg");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "NEXUS CHRONICLES — Official Franchise Portal",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/media/hero-poster.jpg",
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute(
    "content",
    "6zV08bO8dge_EktboyFz4Y4kmX8Ung7KmncsDAY0jcY",
  );
});

test("press kit page lists the public downloads", async ({ page }) => {
  await page.goto("/press");
  await expect(page.getByRole("heading", { name: "Materials for coverage and partners" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Pitch Deck \(PDF\)/ })).toHaveAttribute(
    "href",
    /press-kit\/Nexus-Chronicles-Pitch-Deck\.pdf$/,
  );
  const pdf = await page.request.get("/press-kit/Nexus-Chronicles-Pitch-Deck.pdf");
  expect(pdf.ok()).toBe(true);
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
  await expect(video).toHaveAttribute("poster", "/media/hero-poster-4k.webp");
  await expect(page.locator("video.hero-video source")).toHaveAttribute(
    "src",
    "/media/hero-reel-audio.mp4",
  );
  await expect(page.locator("video.hero-video")).toHaveJSProperty("muted", true);
  await page.getByRole("button", { name: "Enable Sound" }).click();
  await expect(page.locator("video.hero-video")).toHaveJSProperty("muted", false);
  await page.getByRole("button", { name: "Watch Trailer" }).click();
  const trailer = page.getByRole("dialog", { name: "Nexus Chronicles trailer" });
  await expect(trailer).toBeVisible();
  await expect(trailer.locator("video")).toHaveAttribute(
    "src",
    "/media/hero-reel-audio.mp4",
  );
  await page.getByRole("button", { name: "Close trailer" }).click();
  await expect(trailer).toHaveCount(0);
  const premiere = page.locator("video.premiere-video").first();
  await premiere.scrollIntoViewIfNeeded();
  await expect(premiere).toHaveAttribute("src", "/media/s3-premiere-teaser.mp4");
  await expect(premiere).toHaveAttribute("poster", "/media/ep01-facts-of-you.webp");
  await page.getByRole("button", { name: "Play premiere trailer" }).first().click();
  await page.getByRole("button", { name: "Mute trailer" }).first().click();
  await expect(premiere).toHaveJSProperty("muted", true);
  await expect(page.locator(".scroll-progress-bar")).toHaveCount(1);

  await expect(page.getByText("PRE-ZIP INTEGRATION")).toHaveCount(0);
  await expect(page.getByText("Prime Dossier")).toHaveCount(0);
  await expect(page.getByText("char-kuroh-prime-001")).toHaveCount(0);

  await page.getByRole("button", { name: "Saelith", exact: true }).click();
  await expect(page.locator(".spotlight-copy").getByRole("heading", { name: "Saelith" })).toBeVisible();

  const images = page.locator("img");
  const count = await images.count();
  expect(count).toBeGreaterThan(4);
  await assertImagesLoaded(page);

  await page.getByRole("button", { name: /Kuroh — The Fractured One/i }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: /Kuroh/i })).toBeVisible();
  await page.getByRole("button", { name: "Next artwork" }).click();
  await expect(dialog.getByRole("heading", { name: /Saelith/i })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("heading", { name: /Orion/i })).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("heading", { name: /Saelith/i })).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  expect(errors).toEqual([]);
});

test("character search works without canon filters", async ({ page }) => {
  await page.goto("/characters");
  await page.getByRole("button", { name: "Riven", exact: true }).click();
  await expect(page.locator(".spotlight-copy").getByRole("heading", { name: "Riven" })).toBeVisible();
  await page.getByLabel("Search characters").fill("Riven");
  await expect(page.getByRole("heading", { name: /Riven/i }).first()).toBeVisible();
  await expect(page.getByLabel("Filter by canon status")).toHaveCount(0);
  await expect(page.getByText("Pending ZIP merge")).toHaveCount(0);
});

test("archive search, faction explorer, and redaction toggle work", async ({ page }) => {
  await page.goto("/archive");
  await expect(page.getByText(/indexed documents/i)).toBeVisible();
  await page.getByLabel("Search lore archive").fill("Silent Bell");
  await expect(page.getByText(/Silent Bell/i).first()).toBeVisible();
  await page.getByLabel("Search lore archive").fill("Repository Integration Audit");
  await expect(page.getByText("audit-repository-integration-001")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /Repository Integration Audit/i })).toHaveCount(0);
  await page.getByLabel("Search lore archive").fill("Repository Reconciliation Report");
  await expect(page.getByText("canon-reconciliation-report-001")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /Repository Reconciliation Report/i })).toHaveCount(0);

  await page.goto("/worlds");
  await page.getByRole("button", { name: "Witness Collective" }).click();
  await expect(page.getByText(/No single account should monopolize truth/i).first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Vael Crown" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Vael Provisional Government" })).toHaveCount(0);

  await page.goto("/archive/event-silent-bell-001");
  await expect(page.getByText(/recurrent-anchor detection/i).first()).toBeVisible();
  await page.getByRole("button", { name: "Archive View" }).click();
  await expect(page.getByText("[REDACTED BY ARCHIVE CONTINUITY ORDER]")).toBeVisible();
  await page.getByRole("button", { name: "Inspect redaction" }).click();
  await expect(page.getByText(/recurrent-anchor detection/i).first()).toBeVisible();
  await page.getByRole("button", { name: "Reseal redaction" }).click();
  await expect(page.getByText("[REDACTED BY ARCHIVE CONTINUITY ORDER]")).toBeVisible();
});

test("chapter 0 reader, continuity lens, and clash art work", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  await expect(page.getByText("The Engine of Echoes turns. The Narrative Throne remains vacant.")).toBeVisible();
  await page.getByRole("button", { name: "Archive View" }).click();
  await expect(page.getByText("OFFICIAL CONTINUITY RECORD")).toBeVisible();
  await page.getByRole("button", { name: "The Modern Chronicler", exact: true }).click();
  await expect(page.getByText("Custodian of Official Continuity")).toBeVisible();
  const chronicler = page.locator(".spotlight-stage img");
  await expect(chronicler).toHaveCSS("object-position", "50% 10%");
  await page.getByRole("button", { name: "Inspect Key Visual (HD)" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Zoom artwork" }).click();
  await expect(page.getByRole("button", { name: "Fit artwork" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.keyboard.press("l");
  await expect(page.locator(".spotlight-epithet")).toContainText("The Chronicler cannot create truth.");
  await page.getByRole("button", { name: "Orion", exact: true }).click();
  await expect(page.locator(".spotlight-epithet")).toContainText("A denied road remains a road");
  await page.getByRole("button", { name: "Nyx", exact: true }).click();
  await expect(page.locator(".spotlight-epithet")).toContainText("Reality survives through relationships");
  await page.getByRole("button", { name: "Riven", exact: true }).click();
  await expect(page.locator(".spotlight-epithet")).toContainText("constructed crown still collects");

  const clashArt = page.locator(".clash-card img").first();
  await clashArt.scrollIntoViewIfNeeded();
  const loaded = await clashArt.evaluate(async (node: HTMLImageElement) => {
    if (!node.complete) await node.decode().catch(() => undefined);
    return node.complete && node.naturalWidth > 0;
  });
  expect(loaded).toBe(true);

  await page.goto("/chapter-0");
  await expect(page.locator(".manga-panel")).toHaveCount(4);
  await expect(page.locator(".rain-rings")).toHaveCount(4);
  await page.getByRole("button", { name: "Rain Acoustic Mode: OFF" }).click();
  await expect(page.getByRole("button", { name: /Rain Acoustic Mode:/ })).toBeVisible();
  await page.getByRole("button", { name: "Panel focus" }).click();
  await page.getByRole("button", { name: "Next panel" }).click();
  await page.getByRole("button", { name: "Next panel" }).click();
  await expect(page.locator(".manga-panel.focus")).toHaveAttribute("data-panel", "3");
  await expect(page.getByRole("button", { name: "Rain Acoustic Mode: SILENCE" })).toBeVisible();
  await expect(page.locator(".chapter-status")).toHaveText("ALL SOUND DROPS OUT. NOT MUFFLED. EXCISED.");
  await page.getByRole("button", { name: "Next panel" }).click();
  await expect(page.getByText(/who kept the facts of you/i)).toBeVisible();

  expect(errors).toEqual([]);
});

test("story explorer shows all twelve Season 3 titles", async ({ page }) => {
  await page.goto("/story");
  await expect(page.getByText("The Unwritten Testimony").first()).toBeVisible();
  for (const title of SEASON_THREE_TITLES) {
    await expect(page.getByRole("heading", { name: title, exact: true }).first()).toBeVisible();
  }
  await expect(page.getByText("Title pending ZIP merge")).toHaveCount(0);
  await page.getByRole("button", { name: "Season 1" }).click();
  await expect(page.getByRole("heading", { name: "The Fracture", exact: true })).toBeVisible();
  await expect(page.getByText("The Sound Before Impact").first()).toBeVisible();
  await page.getByRole("button", { name: "Season 2" }).click();
  await expect(
    page.getByRole("heading", { name: "The Constructed Crown", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("The Shelter King").first()).toBeVisible();
  await page.getByRole("button", { name: "Saga Pitch" }).click();
  await expect(page.getByText("Seven-Character Three-Season Arc Matrix")).toBeVisible();
  await page.getByRole("button", { name: "Season 3" }).click();
  await expect(page.getByText("The Facts of You").first()).toBeVisible();
});

test("story explorer surfaces Episode 1", async ({ page }) => {
  await page.goto("/story");
  await page.getByRole("link", { name: "Read Episode 1" }).click();
  await expect(page).toHaveURL(/\/story\/s3-ep01/);
  await expect(page.getByRole("heading", { name: "The Facts of You", exact: true })).toBeVisible();
  await page.getByRole("tab", { name: "Screenplay" }).click();
  await expect(page.getByText(/EPISODE 01: "THE FACTS OF YOU"/i)).toBeVisible();
  await expect(page.getByRole("tab", { name: "Audit log" })).toHaveCount(0);
  await expect(page.getByText("Siya's Season 2/3 ZIP packages")).toHaveCount(0);
});

test("mobile hero controls stay centered and navbar stays clean", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const pill = page.locator(".hero-controls");
  await expect(pill).toBeVisible();
  const box = await pill.boundingBox();
  expect(box).toBeTruthy();
  if (box) {
    const center = box.x + box.width / 2;
    expect(Math.abs(center - 195)).toBeLessThan(18);
  }
  await page.evaluate(() => window.scrollTo(0, 900));
  const topbar = page.locator(".topbar");
  await expect(topbar).toHaveCSS("isolation", "isolate");
  const bg = await topbar.evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(bg).not.toMatch(/255,\s*255,\s*255/);
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("link", { name: "Chapter 0", exact: true })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  expect(overflow).toBe(false);
  await page.goto("/chapter-0");
  const chapterOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(chapterOverflow).toBe(false);
  await expect(page.getByRole("button", { name: /Rain Acoustic Mode:/ })).toBeVisible();
});

test("interactive overture launches, advances, and can skip or replay", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  await page.getByRole("link", { name: "Launch Interactive Overture" }).click();
  await expect(page).toHaveURL(/\/overture/);
  await expect(page.locator(".overture")).toHaveAttribute("data-act", "bell");
  await expect(page.getByRole("button", { name: "STRIKE THE SILENT BELL" })).toBeVisible();
  const canvas = page.locator("canvas.overture-canvas");
  await expect(canvas).toBeVisible();
  const painted = await canvas.evaluate((node: HTMLCanvasElement) => node.width > 0 && node.height > 0);
  expect(painted).toBe(true);

  await page.getByRole("button", { name: "STRIKE THE SILENT BELL" }).click();
  await expect(page.locator(".overture")).toHaveAttribute("data-act", "engine");
  await page.getByRole("button", { name: "Skip to Portal" }).click();
  await expect(page).toHaveURL("/");

  await page.goto("/trailers");
  await page.getByRole("link", { name: "Launch Interactive Overture" }).click();
  await page.getByRole("button", { name: "STRIKE THE SILENT BELL" }).click();
  await expect(page.locator(".overture")).toHaveAttribute("data-act", /engine|end/);
  await page.getByRole("button", { name: "Mute" }).click();
  await expect(page.getByRole("button", { name: "Sound" })).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/overture");
  await page.getByRole("button", { name: "STRIKE THE SILENT BELL" }).click();
  await expect(page.getByRole("button", { name: "Replay Overture" })).toBeVisible();
  await page.getByRole("button", { name: "Replay Overture" }).click();
  await expect(page.locator(".overture")).toHaveAttribute("data-act", "bell");

  expect(errors).toEqual([]);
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
  await expect(page.locator(".hero-lockup")).toBeVisible();
  await expect(page.getByLabel("Production status")).toBeVisible();

  expect(errors).toEqual([]);
});

test("unknown routes, login switch, and story markdown stay readable", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page.getByRole("heading", { name: "This page is not in the archive" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Return to the portal" })).toBeVisible();

  await page.goto("/login");
  await page.getByLabel("Username").fill("studio-review");
  await page.getByLabel("Password").fill("review-only");
  await page.getByRole("button", { name: "Register" }).click();
  await expect(page.getByLabel("Full Name")).toHaveValue("");
  await expect(page.getByLabel("Username")).toHaveValue("");
  await expect(page.getByLabel("Password")).toHaveValue("");

  await page.goto("/story");
  await page.getByRole("button", { name: "Season 1" }).click();
  await expect(page.locator(".episode-card").getByText("**")).toHaveCount(0);
  await expect(page.getByText("Census of Ghosts").first()).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ["/timeline", "/archive", "/story/s3-ep01"]) {
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow).toBe(false);
  }
  await page.goto("/characters/char-riven-prime-001");
  await expect(page.getByText(/intentional in-universe mystery/i).first()).toBeVisible();
  await expect(page.getByText(/prior repository canon/i)).toHaveCount(0);
  await expect(page.getByText(/Pending ZIP/i)).toHaveCount(0);

  await page.goto("/systems");
  await expect(page.getByText(/under-review/i)).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Supporting V2 framework" })).toHaveCount(0);
});

test("Witness Pass login and register stay local and leave the portal public", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole("link", { name: "Witness Pass" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
  await expect(page.getByText("Witness Pass", { exact: true }).first()).toBeVisible();
  await expect(page.locator(".witness-rain")).toBeVisible();
  await expect(page.locator(".witness-art")).toHaveAttribute("src", /char-kuroh\.webp$/);
  await expect(page.getByLabel("Username")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
  await expect(page.getByLabel("Full Name")).toHaveCount(0);

  await page.getByRole("button", { name: "Register" }).click();
  await expect(page.getByRole("heading", { name: "Register" })).toBeVisible();
  await page.getByLabel("Full Name").fill("Mira Vale");
  await page.getByLabel("Username").fill("mira-vale");
  await page.getByLabel("Password").fill("rainlight");
  await page.getByRole("button", { name: "Create" }).click();
  await expect(page.getByRole("heading", { name: "Mira Vale" })).toBeVisible();
  await expect(page.getByText("mira-vale")).toBeVisible();
  await expect(page.getByText(/stored only in this browser/i)).toBeVisible();

  const stored = await page.evaluate(() => localStorage.getItem("nexus-witness-accounts") || "");
  expect(stored).toContain("mira-vale");
  expect(stored).not.toContain("rainlight");

  await page.getByRole("link", { name: "Return to portal" }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".hero-lockup")).toHaveText("NEXUS CHRONICLES");
  if (await menu.isVisible()) await menu.click();
  await expect(page.getByRole("link", { name: "mira-vale" })).toBeVisible();

  await page.goto("/characters");
  await expect(page.getByRole("heading").first()).toBeVisible();

  await page.goto("/witness-pass");
  await expect(page.getByRole("heading", { name: "Mira Vale" })).toBeVisible();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();

  await page.getByLabel("Username").fill("mira-vale");
  await page.getByLabel("Password").fill("rainlight");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByRole("heading", { name: "Mira Vale" })).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Mira Vale" })).toBeVisible();
  await expect(page.locator(".witness-rain")).toBeVisible();
  await expect(page.locator(".witness-rain")).toHaveAttribute("data-reduced", "true");

  expect(errors).toEqual([]);
});

test("hero 3D depth layers, hotspot zoom, and Archive Sanctum walkthrough work", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  const cutout = page.locator("img.hero-foreground-cutout");
  await expect(cutout).toBeVisible();
  const cutoutLoaded = await cutout.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
  expect(cutoutLoaded).toBe(true);

  await expect(page.locator(".hero-lockup-reflection")).toHaveText("NEXUS CHRONICLES");
  const reflectionTransform = await page
    .locator(".hero-lockup-reflection")
    .evaluate((el) => getComputedStyle(el).transform);
  expect(reflectionTransform).toContain("-1");

  const hotspot = page.getByRole("button", { name: /Approach the Throne/i });
  await expect(hotspot).toBeVisible();
  await hotspot.click();

  await expect(page.locator(".hero-reel")).toHaveAttribute("data-sanctum-phase", /zooming|entering|open/);
  const sanctum = page.getByRole("dialog", { name: "Archive Sanctum Walkthrough" });
  await expect(sanctum).toBeVisible({ timeout: 5000 });
  await expect(sanctum).toHaveAttribute("data-chamber", "1");
  await expect(sanctum.getByRole("heading", { name: "Threshold of the Silent Bell" })).toBeVisible();

  await page.mouse.move(200, 200);
  await page.mouse.wheel(0, 820);
  await expect(sanctum).toHaveAttribute("data-chamber", "2");
  await expect(sanctum.getByRole("heading", { name: "The Engine Wound" })).toBeVisible();

  await sanctum.getByRole("button", { name: /The Vacant Narrative Throne/i }).click();
  await expect(sanctum).toHaveAttribute("data-chamber", "4");
  await expect(sanctum).toHaveAttribute("data-phase", "hold");
  await expect(sanctum.getByRole("heading", { name: "The Vacant Narrative Throne" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(sanctum).toHaveCount(0);
  await expect(page.locator(".hero-reel")).toHaveAttribute("data-sanctum-phase", "idle");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: /Approach the Throne/i }).click();
  await expect(page.getByRole("dialog", { name: "Archive Sanctum Walkthrough" })).toBeVisible();
  await page.getByRole("button", { name: "Return to Portal" }).click();
  await expect(page.getByRole("dialog", { name: "Archive Sanctum Walkthrough" })).toHaveCount(0);

  expect(errors).toEqual([]);
});

test("interactive graphic-novel experience runs through all scenes and sound toggle", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  await page.getByRole("link", { name: "Interactive Experience" }).click();
  await expect(page).toHaveURL(/\/experience$/);

  const shell = page.locator("main.exp-shell");
  await expect(shell).toHaveAttribute("data-scene", "liquid-wipe");
  await expect(page.locator("canvas.exp-liquid-canvas")).toBeVisible();

  const soundBtn = page.getByRole("button", { name: /Sound On/i });
  await soundBtn.click();
  await expect(page.getByRole("button", { name: /Sound Off/i })).toBeVisible();

  // Drag across the liquid veil canvas to tear it open or finish via fallback button
  const box = await page.locator("canvas.exp-liquid-canvas").boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.35);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.35, { steps: 10 });
    await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.65, { steps: 10 });
    await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.65, { steps: 10 });
    await page.mouse.up();
  }
  const tearBtn = page.getByRole("button", { name: "Tear the Veil" });
  if (await tearBtn.isVisible().catch(() => false)) {
    await tearBtn.click();
  }

  await expect(shell).toHaveAttribute("data-scene", /silhouette|eyes-pedestal/);
  if ((await shell.getAttribute("data-scene")) === "silhouette") {
    await page.getByRole("button", { name: "Continue" }).click();
  }
  await expect(shell).toHaveAttribute("data-scene", "eyes-pedestal");

  await page.getByRole("button", { name: /Archive Tuning Fork/i }).click();
  await expect(shell).toHaveAttribute("data-scene", "channel");
  await expect(shell).toHaveAttribute("data-relic", "causality");

  // Jump cleanly through freefall -> shatter finale via progress dots & verify finale
  await page.getByRole("button", { name: /Jump to VI/i }).click();
  await expect(shell).toHaveAttribute("data-scene", "shatter-finale");
  await expect(page.getByRole("heading", { name: /THE NEXUS CHRONICLES EXPERIENCE/i })).toBeVisible();

  await page.getByRole("button", { name: "Replay Experience" }).click();
  await expect(shell).toHaveAttribute("data-scene", "liquid-wipe");

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(overflow).toBe(false);
  expect(errors).toEqual([]);
});

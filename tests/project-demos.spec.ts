import { expect, test } from "@playwright/test";

test("StreamToPrint only makes a label for a complete order in the chosen format", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("./writeups/stream-to-print/");
  await expect(page.getByRole("link", { name: "Open app" })).toHaveAttribute("href", "https://streamtoprint.ankvale.com/");
  const screens = page.getByRole("group", { name: "StreamToPrint on iPhone" });
  for (const name of ["Streams", "Printer"]) {
    const option = screens.getByRole("button", { name, exact: true });
    await option.click();
    await expect(option).toHaveAttribute("aria-pressed", "true");
    const link = screens.getByRole("link", { name: `View ${name} screenshot at full size` });
    const src = await link.getAttribute("href");
    expect(src).toContain(`/stream-to-print/${name.toLowerCase()}.png`);
    await expect(link.getByRole("img")).toHaveAttribute("src", src!);
    expect(await link.getByRole("img").evaluate(async (el: HTMLImageElement) => {
      await el.decode();
      return [el.naturalWidth, el.naturalHeight];
    })).toEqual([921, 2000]);
  }
  await page.setViewportSize({ width: 900, height: 780 });
  await expect(screens.getByRole("img")).toHaveCount(2);
  await page.setViewportSize({ width: 320, height: 720 });
  const preview = page.getByRole("status", { name: "Thermal label" });
  const fields = preview.locator(".label-buyer, strong");
  await expect(fields).toHaveText(["Mei Tan", "A17", "2"]);
  await page.getByRole("button", { name: /theme/ }).click();
  for (const field of await fields.all()) {
    await expect(field).toHaveCSS("color", "rgb(36, 36, 33)");
  }
  await page.getByRole("button", { name: /Is A17 still available/ }).click();
  await expect(preview).toContainText("No label");
  await page.getByRole("button", { name: /Priya/ }).click();
  await expect(preview).toContainText("Switch to the + format");
  await page.keyboard.press("Tab");
  await expect(preview).toContainText("Switch to the + format");
  await page.getByRole("button", { name: "A17 +2", exact: true }).click();
  await expect(fields).toHaveText(["Priya", "B04", "3"]);
  const custom = page.getByRole("textbox", { name: "Your comment" });
  await custom.fill("P22 + 14");
  await expect(fields).toHaveText(["You", "P22", "14"]);
  for (const comment of ["P22 +0", "P22 +101", "Do you have P22 +3?", "P22 +3 please", "P22 x5"]) {
    await custom.fill(comment);
    await expect(preview).toContainText("No label");
  }
  await page.getByRole("button", { name: "A17 x2", exact: true }).press("Enter");
  await expect(fields).toHaveText(["You", "P22", "5"]);
});

test("sample orders consume the best prices first and stop on an empty book", async ({ page }) => {
  await page.goto("./writeups/cpp-orderbook/");
  const buy = page.getByRole("button", { name: "Buy 100" });
  const sell = page.getByRole("button", { name: "Sell 100" });
  const quotes = page.locator(".quote-row dd");
  await expect(quotes).toHaveText(["99.99", "0.02", "100.01"]);
  const price = page.getByRole("slider", { name: /market depth/ });
  await price.focus();
  await price.press("ArrowRight");
  await price.press("ArrowRight");
  await expect(price).toHaveAttribute("aria-valuetext", "100.02 · Ask 100 · Total 140");
  await buy.click();
  await expect(quotes).toHaveText(["99.99", "0.03", "100.02"]);
  await expect(page.locator(".demo-note")).toContainText("100.016");
  await sell.click();
  await expect(quotes).toHaveText(["99.98", "0.04", "100.02"]);
  for (let i = 0; i < 12; i++) await buy.click();
  for (let i = 0; i < 10; i++) await sell.click();
  await expect(page.getByRole("button", { name: "No asks" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "No bids" })).toBeDisabled();
  await page.getByRole("button", { name: "Reset Market depth" }).click();
  await expect(quotes).toHaveText(["99.99", "0.02", "100.01"]);
});

test("touching a price then buying shows the execution price", async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
    viewport: { width: 320, height: 720 },
  });
  await page.goto("./writeups/cpp-orderbook/");
  const input = page.getByRole("slider");
  await input.scrollIntoViewIfNeeded();
  const { width, height } = (await input.boundingBox())!;
  await input.tap({ position: { x: width * 0.69, y: height / 2 } });
  const readout = page.locator(".demo-note .font-mono");
  await expect(readout).toContainText("Ask");
  await page.getByRole("button", { name: "Buy 100" }).tap();
  await expect(readout).toHaveCount(0);
  await expect(page.locator(".demo-note [role=status]")).toHaveText("Bought 100 at 100.016 on average.");
  await page.close();
});

test("Drawbridge uses the desktop captures and explains how a follow-up branches", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("./writeups/drawbridge/");
  const navigation = page.getByRole("navigation", { name: "In this write-up" });
  await expect(navigation.getByRole("link", { name: "Visit site" })).toHaveAttribute("href", "https://drawbridge.ankvale.com/");
  await expect(page.getByRole("link", { name: "web app" })).toHaveAttribute("href", "https://app-drawbridge.ankvale.com/");
  await expect(page.getByRole("link", { name: "Tauri 2 desktop app" })).toHaveAttribute("href", "https://drawbridge.ankvale.com/downloads/");
  await expect(navigation.getByRole("link", { name: "GitHub" })).toHaveCount(0);
  const gallery = page.getByRole("figure", { name: "Drawbridge desktop app" });
  const image = gallery.getByRole("img");
  await expect(gallery.locator("figcaption")).toContainText("saved question");
  for (const [label, file] of [
    ["Chat", "conversation"], ["Notes", "markdown"], ["Passage", "select"],
    ["Region", "region"], ["Map", "map"], ["Git", "terminal"],
  ]) {
    const button = gallery.getByRole("button", { name: label, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const src = await image.getAttribute("src");
    expect(src).toContain(`/drawbridge/${file}.webp`);
    await expect(gallery.getByText("Full size")).toHaveAttribute("href", src!);
    const size = await image.evaluate(async (el: HTMLImageElement) => {
      await el.decode();
      return {
        actual: [el.naturalWidth, el.naturalHeight],
        declared: [Number(el.getAttribute("width")), Number(el.getAttribute("height"))],
      };
    });
    expect(size.actual, label).toEqual(size.declared);
  }
  const tree = page.getByRole("figure", { name: "Example reading tree" });
  await expect(tree).toContainText("selected reply");
  await tree.getByRole("button", { name: /Why scale/ }).click();
  await expect(tree).toContainText("nearby pages");
  await tree.getByRole("button", { name: /My notes/ }).click();
  await expect(tree).toContainText("rectangle around the attention diagram");
});

test("Kinetic Overcharge plays both captioned clips on demand and stops when switching views", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("./writeups/kinetic-overcharge/");
  await expect(page.getByRole("link", { name: "Game site" })).toHaveAttribute("href", "https://kinetic-overcharge.ankvale.com/");
  await expect(page.getByRole("link", { name: /download V2/ })).toHaveAttribute("href", "https://kinetic-overcharge.ankvale.com/#download");
  const gallery = page.getByRole("group", { name: "Kinetic Overcharge gameplay" });
  const video = gallery.locator("video");
  for (const [id, duration, next] of [["flight", 14, "Battle"], ["battle", 18, "Arenas"]] as const) {
    const src = await video.getAttribute("src");
    expect(src).toContain(`/kinetic-overcharge/${id}.mp4`);
    await expect(gallery.getByRole("link", { name: "Open video" })).toHaveAttribute("href", src!);
    await expect(video).toHaveAttribute("preload", "none");
    await expect(video).toHaveJSProperty("controls", true);
    await expect(video).toHaveAttribute("playsinline", "");
    await expect(video).toHaveJSProperty("paused", true);
    const playing = await video.evaluateHandle(async (el: HTMLVideoElement) => {
      const poster = new Image();
      poster.src = el.poster;
      await poster.decode();
      el.textTracks[0].mode = "showing";
      await el.play();
      return el;
    });
    await expect.poll(() => playing.evaluate(el => el.currentTime)).toBeGreaterThan(0);
    await expect.poll(() => playing.evaluate(el => el.textTracks[0].cues?.length ?? 0)).toBeGreaterThan(0);
    expect(await playing.evaluate(el => el.duration)).toBeCloseTo(duration, 1);
    await playing.evaluate(el => { el.currentTime = el.duration / 2; });
    await expect.poll(() => playing.evaluate(el => el.currentTime)).toBeGreaterThan(duration / 2);
    await gallery.getByRole("button", { name: new RegExp(next) }).click();
    await expect.poll(() => playing.evaluate(el => el.paused)).toBe(true);
    await playing.dispose();
  }
  await expect(video).toHaveCount(0);
  await expect(gallery.getByRole("button", { name: "Next arena" })).toBeVisible();
});

test("Kinetic Overcharge shows ten distinct arena images and supports keyboard navigation", async ({ page, request }) => {
  await page.goto("./writeups/kinetic-overcharge/");
  await page.getByRole("button", { name: /Arenas/ }).click();
  const next = page.getByRole("button", { name: "Next arena" });
  const image = page.locator(".arena-image");
  const images = new Set<string>();
  for (let i = 0; i < 10; i++) {
    await expect(page.locator(".arena-name span")).toContainText(`${String(i + 1).padStart(2, "0")} / 10`);
    await image.evaluate((el: HTMLImageElement) => el.decode());
    const url = await image.getAttribute("src");
    images.add(url!);
    expect((await request.get(url!)).ok()).toBeTruthy();
    await next.click();
  }
  expect(images.size).toBe(10);
  await expect(image).toHaveAttribute("alt", /Overcharge arena/);
  await next.press("ArrowLeft");
  await expect(image).toHaveAttribute("alt", /Vertigo arena/);
});

test("AlwaysPCN compares two full-size captures of the same endpoints", async ({ page }) => {
  await page.goto("./writeups/alwayspcn/");
  const figure = page.getByRole("figure", { name: "AlwaysPCN route comparison" });
  const image = figure.getByRole("img");
  const cases = [
    ["Default weights", "connectors", "16.7 km", "58%", "75 min", "934 m"],
    ["Equal weights", "distance", "15.1 km", "31%", "127 min", "7.8 km"],
  ];
  for (const [label, file, distance, share, time, walk] of cases) {
    const option = figure.getByRole("button", { name: new RegExp(label) });
    await option.click();
    await expect(option).toHaveAttribute("aria-pressed", "true");
    await expect(option).toContainText(distance);
    await expect(option).toContainText(share);
    await expect(figure.locator("figcaption")).toContainText(`${time} estimated · ${walk} on foot`);
    const src = await image.getAttribute("src");
    expect(src).toContain("/alwayspcn/" + file + ".webp");
    await expect(figure.getByText("Full size")).toHaveAttribute("href", src!);
    await expect(image).toHaveAttribute("alt", new RegExp(share));
    expect(await image.evaluate(async (el: HTMLImageElement) => {
      await el.decode();
      return [el.naturalWidth, el.naturalHeight];
    })).toEqual([2560, 1600]);
  }
  await expect(page.getByRole("link", { name: "Open app" })).toHaveAttribute("href", "https://alwayspcn.ankvale.com/");
  const phone = page.getByRole("group", { name: "AlwaysPCN on a phone" });
  await expect(phone.getByRole("img")).toHaveCount(2);
  await page.setViewportSize({ width: 320, height: 720 });
  for (const [name, file] of [["Navigation", "navigation"], ["Road penalties", "penalties"]]) {
    await phone.getByRole("button", { name }).click();
    const screen = phone.getByRole("link", { name: `View ${name} screenshot at full size` });
    await expect(screen).toHaveAttribute("href", new RegExp(`/alwayspcn/${file}\\.webp$`));
    await screen.getByRole("img").evaluate((el: HTMLImageElement) => el.decode());
  }
});

test("the simulation, emulator and string examples work on their article pages", async ({ page }) => {
  const status = page.locator(".demo-note");
  await page.goto("./writeups/sdl2-minis/");
  await page.getByRole("button", { name: "Add 12 particles" }).click();
  await expect(status).toContainText("76 particles");
  await page.locator(".particle-box").click();
  await expect(status).toContainText("77 particles");
  await page.getByRole("button", { name: "Hide quadtree" }).click();
  await expect(page.locator(".particle-box path")).toHaveCount(0);
  await page.goto("./writeups/chip8/");
  await page.getByRole("button", { name: "XOR sprite" }).click();
  await expect(status).toContainText("restore");
  await page.getByRole("button", { name: "Next sprite" }).click();
  await expect(status).toContainText("Sprite 2");
  await page.goto("./writeups/cu-dna/");
  for (const i of [1, 3, 4]) await page.getByRole("button", { name: `position ${i}` }).click();
  await expect(status).toContainText("168 matches");
});

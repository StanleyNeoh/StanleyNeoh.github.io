import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";

async function openPortfolio(page: Page) {
  await page.goto("./");
  await expect(page.locator("time")).toHaveText(/^\d\d:\d\d:\d\d SGT$/);
}

// Inspect the centre of the plot so changes to the hover hint and reset
// control cannot be mistaken for a change in the rendered geometry.
async function plotPixels(page: Page) {
  const { x, y, width, height } = (await page.locator(".plot-stage").boundingBox())!;
  return page.screenshot({
    clip: {
      x: x + width / 4,
      y: y + height / 4,
      width: width / 2,
      height: height / 2,
    },
  });
}

test("home, original resume, dates and both WorldQuant roles", async ({ page, request }) => {
  await openPortfolio(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Stanley Neoh");
  await expect(page.locator(".bio")).toContainText("D1 Asia team in 2027");
  const url = await page.locator(".resume-link").getAttribute("href");
  expect(url).toBe(new URL("Stanley_Neoh_Resume.pdf", page.url()).pathname);
  const pdf = await request.get(url!);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).equals(await readFile("public/Stanley_Neoh_Resume.pdf"))).toBe(true);
  await page.getByRole("link", { name: "Experience" }).click();
  await expect(page.locator(".nav-link[aria-current]")).toHaveText("Experience");
  await expect(page.getByRole("button", { name: /Citadel Securities/ })).toContainText("Starting 2027");
  await page.getByRole("button", { name: /WorldQuant/ }).click();
  const roles = page.locator("#work-worldquant h4");
  await expect(roles).toHaveText(["Quantitative Researcher", "Quantitative Research Intern"]);
  await expect(roles.last()).toBeVisible();
  await page.getByRole("button", { name: "Expand all" }).click();
  await expect(page.locator(".work-trigger[aria-expanded=true]")).toHaveCount(6);
  await page.getByRole("button", { name: "Collapse all" }).click();
  await expect(page.locator(".work-trigger[aria-expanded=true]")).toHaveCount(0);
});

test("reduced motion, keyboard controls, drag, reset and theme persistence", async ({ page }) => {
  await openPortfolio(page);
  const stage = page.locator(".plot-stage");
  await expect(stage).toHaveAttribute("data-ready", "true");
  await expect(page.getByRole("button", { name: "Play animation" })).toBeVisible();
  await stage.focus();
  const original = await plotPixels(page);
  await stage.press("ArrowRight");
  await expect.poll(async () => (await plotPixels(page)).equals(original)).toBe(false);
  await stage.press("Home");
  await expect.poll(async () => (await plotPixels(page)).equals(original)).toBe(true);
  const { x, y, width, height } = (await stage.boundingBox())!;
  await page.mouse.move(x + width / 2, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + width * 0.75, y + height / 3, { steps: 6 });
  await page.mouse.up();
  await page.mouse.move(0, 0);
  await expect.poll(async () => (await plotPixels(page)).equals(original)).toBe(false);
  await page.getByRole("button", { name: "Reset rotation" }).click();
  await expect(page.getByRole("button", { name: "Reset rotation" })).toHaveCount(0);
  await expect(stage).toBeFocused();
  await expect.poll(async () => (await plotPixels(page)).equals(original)).toBe(true);
  await stage.press("Space");
  await page.getByRole("button", { name: "Pause animation" }).click();
  await page.getByRole("button", { name: "Next figure" }).click();
  await expect(stage).toHaveAttribute("aria-label", "Lorenz attractor");
  await page.getByRole("button", { name: "Next figure" }).click();
  await expect(stage).toHaveAttribute("aria-label", "Gaussian mixture");
  await page.getByRole("button", { name: "Next figure" }).click();
  await expect(stage).toHaveAttribute("aria-label", "Trefoil knot");
  await page.getByRole("button", { name: /theme/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("animation responds to changing motion preferences and rapid figure changes", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openPortfolio(page);
  const stage = page.locator(".plot-stage");
  await expect(stage).toHaveAttribute("data-ready", "true");
  const before = await plotPixels(page);
  await expect.poll(async () => (await plotPixels(page)).equals(before)).toBe(false);
  const next = page.getByRole("button", { name: "Next figure" });
  await next.click();
  await next.click();
  await expect(stage).toHaveAttribute("aria-label", "Gaussian mixture");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("button", { name: "Play animation" })).toBeVisible();
  await page.getByRole("button", { name: "Previous figure" }).click();
  await expect(stage).toHaveAttribute("aria-label", "Lorenz attractor");
  expect(errors).toEqual([]);
});

test("the 2D renderer still rotates with workers and WebGL disabled", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "Worker", { value: undefined });
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value(this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        return type === "webgl2" ? null : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await openPortfolio(page);
  const stage = page.locator(".plot-stage");
  await expect(stage).toHaveAttribute("data-ready", "true");
  const first = await plotPixels(page);
  await stage.press("ArrowDown");
  await expect.poll(async () => (await plotPixels(page)).equals(first)).toBe(false);
});

test("sample orders consume the best prices first and stop on an empty book", async ({ page }) => {
  await openPortfolio(page);
  await page.getByRole("link", { name: "View projects" }).click();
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
  await openPortfolio(page);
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

test("project keyboard navigation and all four other examples", async ({ page }) => {
  await openPortfolio(page);
  const tab = page.getByRole("tab", { selected: true });
  const status = page.locator(".demo-note");
  await tab.press("ArrowRight");
  await expect(tab).toHaveText("AlwaysPCN");
  await expect(page.locator(".project-source:visible")).toHaveAttribute(
    "href",
    "https://github.com/StanleyNeoh/alwayspcn",
  );
  await expect(status).toContainText("78%");
  await page.getByRole("button", { name: "Shortest" }).click();
  await expect(status).toContainText("0%");
  await page.getByRole("button", { name: "Balanced" }).click();
  await expect(status).toContainText("53%");
  await tab.press("ArrowRight");
  await page.getByRole("button", { name: "Add 12 particles" }).click();
  await expect(status).toContainText("76 particles");
  await page.locator(".particle-box").click();
  await expect(status).toContainText("77 particles");
  await page.getByRole("button", { name: "Hide quadtree" }).click();
  await expect(page.locator(".particle-box path")).toHaveCount(0);
  await tab.press("ArrowRight");
  await page.getByRole("button", { name: "XOR sprite" }).click();
  await expect(status).toContainText("restore");
  await page.getByRole("button", { name: "Next sprite" }).click();
  await expect(status).toContainText("Sprite 2");
  await tab.press("End");
  const before = await status.textContent();
  await page.getByRole("button", { name: /position 2/ }).click();
  await expect(status).not.toHaveText(before!);
  await tab.press("ArrowRight");
  await expect(tab).toHaveText("C++ Order Book");
});

test("phone navigation, narrow layout, education and email", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.setViewportSize({ width: 320, height: 720 });
  await openPortfolio(page);
  const open = page.getByRole("button", { name: "Open navigation" });
  await open.click();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(open).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: "Scroll projects right" }).click();
  await expect(page.locator(".project-tabs")).not.toHaveJSProperty("scrollLeft", 0);
  for (const tab of await page.getByRole("tab").all()) {
    await tab.focus();
    await tab.press("Enter");
    await expect(tab).toHaveAttribute("aria-selected", "true");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
  await page.getByText("Courses and grades").click();
  await expect(page.getByRole("table")).toBeVisible();
  await expect(page.getByText("STAT 333")).toBeVisible();
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByText("Copied", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("neohstanley@gmail.com");
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL(/#home$/);
  await expect(page.locator("h1")).toBeInViewport();
});

test("navigation distinguishes the last two sections in tall windows", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 1240 });
  await openPortfolio(page);
  for (const name of ["Education", "Contact", "Education", "Home"]) {
    const link = page.getByRole("navigation").getByRole("link", { name });
    await link.click();
    await expect(link).toHaveAttribute("aria-current", "location");
  }
});

test("printing reveals every role and source without changing the active project", async ({ page }) => {
  await openPortfolio(page);
  await page.getByRole("tab", { name: "AlwaysPCN" }).click();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".work-details:visible")).toHaveCount(6);
  await expect(page.locator(".work-toggle:visible")).toHaveCount(0);
  await expect(page.locator(".project-source:visible")).toHaveCount(5);
  await expect(page.locator(".demo")).toBeHidden();
  await page.emulateMedia({ media: "screen" });
  await expect(page.locator(".work-details:visible")).toHaveCount(0);
  await expect(page.getByRole("tab", { selected: true })).toHaveText("AlwaysPCN");
});

test("static first paint contains the portrait, figure, roles and all five sources", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("./");
  await expect(page.getByRole("img", { name: "Stanley Neoh" })).toBeVisible();
  await expect(page.locator(".project-source:visible")).toHaveCount(5);
  await expect(page.locator("#work-worldquant")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Quantitative Researcher" })).toBeVisible();
  const poster = page.locator(".plot-poster img");
  await expect(poster).toBeVisible();
  await expect(poster).toHaveJSProperty("currentSrc", new URL("trefoil.webp", baseURL).href);
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(poster).toHaveJSProperty("currentSrc", new URL("trefoil-mobile.webp", baseURL).href);
  await page.close();
});

if (process.env.PAGES_URL) {
  const published = new URL(process.env.PAGES_URL);
  published.pathname = published.pathname.replace(/\/?$/, "/");

  test("Pages serves the complete site and sharing metadata under its published path", async ({
    page,
    request,
  }) => {
    const failures: string[] = [];
    page.on("response", (response) => {
      if (response.status() >= 400) failures.push(response.url());
    });
    const worker = page.waitForEvent("worker");
    await openPortfolio(page);
    expect(new URL((await worker).url()).pathname).toContain(published.pathname + "_next/");
    await expect(page.locator(".plot-stage")).toHaveAttribute("data-ready", "true");

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", published.href);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", published.href);
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image?.split("?")[0]).toBe(new URL("opengraph-image.png", published).href);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", image!);
    expect((await request.get(new URL(image!).pathname)).ok()).toBe(true);

    // The poster is hidden once the worker paints. Decode it along with the
    // offscreen logos without relying on the element remaining visible.
    const images = await page.evaluate(() =>
      Promise.all(Array.from(document.images, async (img) => {
        img.loading = "eager";
        await img.decode();
        return img.currentSrc;
      })),
    );
    for (const src of images) {
      expect(new URL(src).pathname.startsWith(published.pathname)).toBe(true);
      expect(src).not.toContain("/_next/image?");
    }
    expect(failures).toEqual([]);
  });
}

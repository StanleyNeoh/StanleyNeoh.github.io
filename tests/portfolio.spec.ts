import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { parse } from "yaml";

const posts = readdirSync("content/writeups").filter((file) => file.endsWith(".md")).map((file) => {
  const raw = readFileSync(`content/writeups/${file}`, "utf8");
  const info = parse(raw.split(/^---\r?$/m)[1]);
  return { slug: file.slice(0, -3), ...info };
});
const published = posts.filter((post) => post.published !== false);
const projects = published.filter((post) => post.featured);
const basePath = process.env.PAGES_URL ? new URL(process.env.PAGES_URL).pathname.replace(/\/$/, "") : "";

test("write-ups use month-only metadata without Jekyll’s reserved date field", async ({ page }) => {
  for (const post of posts) {
    expect(post, post.slug).not.toHaveProperty("date");
    expect(post.month, post.slug).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
  }
  await page.goto("./writeups/");
  const months = page.locator(".post-row time");
  await expect(months).toHaveCount(published.length);
  const ordered: string[] = published.map((post) => post.month).sort().reverse();
  expect(await months.evaluateAll((items) => items.map((item) => item.getAttribute("datetime")))).toEqual(ordered);
  await expect(months).toHaveText(ordered.map((month) =>
    new Date(`${month}-15`).toLocaleDateString("en-GB", { month: "long", year: "numeric" })));
});

test("the notebook introduces recent writing, the archive and a downloadable résumé", async ({ page, request }) => {
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Stanley Neoh");
  await expect(page.locator(".identity")).toContainText("Quant researcher & developer");
  await expect(page.locator(".bio p").first()).toHaveText(/D1 Asia team at Citadel Securities.*Previously at WorldQuant/s);
  await expect(page.getByRole("img", { name: "Stanley Neoh" })).toBeVisible();
  await expect(page.locator(".nav-link")).toHaveText(["Home", "Experience", "Projects", "Write-ups"]);
  await expect(page.locator(".nav-link[aria-current]")).toHaveText("Home");
  const resume = await page.getByRole("link", { name: "Résumé" }).getAttribute("href");
  expect(resume).toBe(`${basePath}/Stanley_Neoh_Resume.pdf`);
  const pdf = await request.get(resume!);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).equals(readFileSync("public/Stanley_Neoh_Resume.pdf"))).toBe(true);
  const recent = page.getByRole("region", { name: "Recent write-ups" });
  const expected = [...published].sort((a, b) =>
    b.month.localeCompare(a.month) || a.slug.localeCompare(b.slug)).slice(0, 3);
  await expect(recent.getByRole("heading", { level: 3 })).toHaveText(expected.map((post) => post.title));
  await expect(page.getByRole("slider")).toHaveCount(0);
  for (const { slug, title } of expected) {
    const link = recent.getByRole("link").filter({ hasText: title });
    await expect(link).toHaveAttribute("href", new RegExp(`^${basePath}/writeups/${slug}/?$`));
  }
  await recent.locator(".post-row").first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(expected[0].title);
  await expect(page.locator(".nav-link[aria-current]")).toHaveText("Write-ups");
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await recent.getByRole("link", { name: "All write-ups" }).click();
  await expect(page.locator(".post-row")).toHaveCount(published.length);
  await page.locator(".post-row").filter({ hasText: "Wildcard matching with the FFT" }).click();
  await expect(page).toHaveURL(/\/writeups\/dft-string\/?$/);
});

test("Projects shows precisely the published, featured write-ups with their public links", async ({ page }) => {
  await page.goto("./projects/");
  await expect(page.locator(".project")).toHaveCount(projects.length);
  for (const { project, slug, source, site, siteLabel = "Open app", icon, cover } of projects) {
    const item = page.locator(".project").filter({ has: page.getByRole("heading", { name: project, exact: true }) });
    await expect(item.locator(".project-links a").first()).toHaveAttribute("href", new RegExp(`/writeups/${slug}/?$`));
    if (icon || cover) {
      const image = item.locator("img");
      await expect(image).toHaveAttribute("src", basePath + (icon || cover));
      await image.evaluate((el: HTMLImageElement) => el.decode());
    }
    if (source) await expect(item.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", source);
    if (site) await expect(item.getByRole("link", { name: `${siteLabel} for ${project}` })).toHaveAttribute("href", site);
  }
  for (const project of projects) {
    await page.getByRole("link", { name: `Read write-up for ${project.project}` }).click();
    await expect(page.locator("h1")).toHaveText(project.title);
    await page.getByRole("navigation", { name: "Main" }).getByText("Projects").click();
    await expect(page.locator(".nav-link[aria-current]")).toHaveText("Projects");
  }
});

test("every published article has a direct route and working navigation on a small screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("response", (response) => { if (response.status() >= 400) errors.push(response.url()); });
  await page.goto("./writeups/");
  await expect(page.locator(".post-row")).toHaveCount(published.length);
  for (const { slug, title } of published) {
    const link = page.locator(".post-row").filter({ hasText: title });
    await expect(link).toHaveAttribute("href", new RegExp(`^${basePath}/writeups/${slug}/?$`));
  }
  for (const { slug, title, month } of published) {
    await page.goto(`./writeups/${slug}/`);
    await expect(page.locator("h1")).toHaveText(title);
    await expect(page.locator(".article-byline time")).toHaveAttribute("datetime", month);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".katex-error")).toHaveCount(0);
    const imageErrors = await page.locator('.article-copy img[src^="/"]').evaluateAll((images: HTMLImageElement[]) =>
      Promise.all(images.map((image) => {
        image.loading = "eager";
        return image.decode().catch(() => image.src);
      })));
    expect(imageErrors.filter(Boolean), slug).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), slug).toBe(320);
    const missing = await page.locator('a[href^="#"]').evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")!.slice(1)).filter((hash) => !document.getElementById(decodeURIComponent(hash))));
    expect(missing).toEqual([]);
  }
  expect(errors).toEqual([]);
});

test("theme, contact, experience and education remain accessible from a phone", async ({ browserName, context, page }) => {
  if (browserName === "chromium") await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("./");
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByText("Copied", { exact: true })).toBeVisible();
  if (browserName === "chromium") {
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("neohstanley@gmail.com");
  }
  await page.getByRole("button", { name: /theme/ }).click();
  await page.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(page).toHaveURL(/\/experience\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Experience");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".nav-link[aria-current]")).toHaveText("Experience");
  await expect(page.locator(".experience-list .job")).toHaveCount(6);
  const logos = page.locator(".job img");
  await expect(logos).toHaveCount(8);
  const files = await logos.evaluateAll(async (images: HTMLImageElement[]) => Promise.all(images.map(async (img) => {
    img.loading = "eager";
    await img.decode();
    return { src: img.getAttribute("src"), alt: img.getAttribute("alt") };
  })));
  expect(new Set(files.map(({ src }) => src)).size).toBe(8);
  for (const { src, alt } of files) {
    expect(src).toMatch(new RegExp(`^${basePath}/organizations/`));
    expect(alt).toBe("");
  }
  await expect(page.locator(".experience-list .job").first()).toContainText("Starting 2027");
  await expect(page.locator(".experience-list .job").first()).toContainText("C++ HFT Quant Developer, D1 Asia");
  const education = page.locator("#education");
  await expect(education).toContainText("National University of Singapore");
  await expect(education).toContainText("University of Waterloo");
  await expect(education).not.toContainText(/GPA|Dean.s List|Grades|A\+/i);
  await page.getByRole("button", { name: /theme/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("the text, project links and equations are accessible without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto("./");
  await expect(page.locator(".portrait")).toBeVisible();
  await expect(page.locator(".recent .post-row")).toHaveCount(Math.min(3, published.length));
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page.locator(".project-links")).toHaveCount(projects.length);
  await page.goto("./writeups/dft-string/");
  await expect(page.locator(".article-copy .katex-display").first()).toBeVisible();
  await expect(page.getByText("Where the FFT helps", { exact: true }).last()).toBeVisible();
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("./writeups/alwayspcn/");
  await expect(page.getByRole("link", { name: "View equal weights" })).toHaveAttribute("href", /\/distance\.webp$/);
  await expect(page.getByRole("group", { name: "AlwaysPCN on a phone" }).getByRole("img")).toHaveCount(2);
  await page.goto("./writeups/drawbridge/");
  await expect(page.getByRole("link", { name: "View git" })).toHaveAttribute("href", /\/terminal\.webp$/);
  await page.goto("./writeups/kinetic-overcharge/");
  await expect(page.locator("video[controls]")).toHaveAttribute("src", /\/flight\.mp4$/);
  await expect(page.getByRole("link", { name: "Watch King of the Hill" })).toHaveAttribute("href", /\/battle\.mp4$/);
  await page.goto("./writeups/kinetic-overcharge/field-kit/");
  const atlas = page.getByRole("figure", { name: "Arena studies and time trials" });
  const flights = atlas.getByRole("link", { name: "Flight", exact: true });
  await expect(flights).toHaveCount(10);
  await expect(flights.first()).toBeVisible();
  await page.close();
});

const fieldKit = "writeups/kinetic-overcharge/field-kit/";

if (process.env.PAGES_URL) {
  const site = new URL(process.env.PAGES_URL);
  site.pathname = site.pathname.replace(/\/?$/, "/");
  test("the Pages export serves canonical metadata, images and local write-up links under its base path", async ({ page, request }) => {
    for (const route of ["", "projects/", "experience/", "writeups/", fieldKit, ...published.map(({ slug }) => `writeups/${slug}/`)]) {
      await page.goto(`./${route}`);
      const url = new URL(route, site).href;
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url);
      const image = await page.locator('meta[property="og:image"]').getAttribute("content");
      expect(image?.split("?")[0]).toBe(new URL("opengraph-image.png", site).href);
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", image!);
      expect((await request.get(new URL(image!).pathname)).ok()).toBe(true);
      const local = await page.locator('a, img, video, track').evaluateAll(items =>
        items.flatMap((item) => ["href", "src", "poster"].map((key) => item.getAttribute(key) ?? ""))
          .filter((url) => url.startsWith("/")));
      for (const href of local) expect(href.startsWith(site.pathname), href).toBe(true);
    }
  });
}

test("the sitemap lists the four sections, the field kit and published write-ups", async ({ request }) => {
  const site = new URL(process.env.PAGES_URL || process.env.SITE_URL || "https://stanleyneoh.github.io");
  site.pathname = site.pathname.replace(/\/?$/, "/");
  const response = await request.get("./sitemap.xml");
  expect(response.status()).toBe(200);
  const links = Array.from((await response.text()).matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]);
  const expected = ["", "experience/", "projects/", "writeups/", fieldKit, ...published.map(({ slug }) => `writeups/${slug}/`)];
  expect(links.sort()).toEqual(expected.map((path) => new URL(path, site).href).sort());
  for (const post of posts.filter((post) => !post.published && post.published !== undefined)) {
    expect((await request.get(`./writeups/${post.slug}/`)).status()).toBe(404);
  }
});

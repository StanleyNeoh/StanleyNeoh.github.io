import { expect, test } from "@playwright/test";

test("the flight and pilot sequences lead into the field kit on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("./writeups/kinetic-overcharge/");
  const flight = page.getByRole("figure", { name: "Night Shift time trial" });
  await flight.getByText("Glide", { exact: true }).click();
  await expect(flight.getByRole("img")).toHaveAttribute("alt", /34 m\/s and 100 HP/);
  await flight.getByRole("radio", { name: "Glide" }).press("ArrowRight");
  await expect(flight.getByRole("radio", { name: "Boost" })).toBeChecked();
  await expect(flight.getByRole("img")).toHaveAttribute("alt", /53 m\/s with 90 HP/);
  await expect(flight.getByRole("link")).toHaveAttribute("href", /night-shift-boost.webp$/);
  await flight.getByRole("link").click();
  const viewer = page.getByRole("dialog", { name: "Night Shift · V2 image viewer" });
  await expect(viewer.getByRole("img")).toHaveAttribute("src", /night-shift-boost.webp$/);
  await viewer.getByRole("button", { name: "Next image" }).click();
  await expect(viewer.getByRole("link", { name: "Image file" })).toHaveAttribute("href", /night-shift-tunnel.webp$/);
  await page.keyboard.press("ArrowRight");
  await expect(viewer.getByRole("img")).toHaveAttribute("src", /night-shift-takeoff.webp$/);
  await page.setViewportSize({ width: 844, height: 390 });
  expect((await viewer.getByRole("img").boundingBox())?.height).toBe(390);
  await viewer.getByRole("button", { name: "Previous image" }).click();
  await expect(viewer.getByRole("img")).toHaveAttribute("src", /night-shift-tunnel.webp$/);
  await page.keyboard.press("Escape");
  await expect(viewer).not.toBeVisible();
  await expect(flight.getByRole("radio", { name: "Tunnel" })).toBeChecked();
  await page.setViewportSize({ width: 320, height: 740 });
  const art = page.getByRole("figure", { name: "Pilot design iterations" });
  await art.getByText("Ink", { exact: true }).click();
  await expect(art.getByRole("img")).toHaveAttribute("src", /pilots-ink.webp$/);

  await page.getByRole("link", { name: "Field kit", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kinetic Overcharge field kit");
  await expect(page.locator(".nav-link[aria-current]")).toHaveText("Write-ups");
  const gameplay = page.getByRole("figure", { name: "Gameplay captures" });
  await gameplay.getByRole("combobox").selectOption({ label: "Original game · V1" });
  await gameplay.getByText("Launcher", { exact: true }).click();
  await expect(gameplay.getByRole("img")).toHaveAttribute("src", /v1-launcher.webp$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await gameplay.getByRole("combobox").selectOption({ label: "Practice range · V2" });
  await gameplay.getByText("Missile", { exact: true }).click();
  await expect(gameplay.getByRole("img")).toHaveAttribute("src", /v2-missile.webp$/);

  await page.getByRole("link", { name: "Arenas", exact: true }).click();
  const atlas = page.getByRole("figure", { name: "Arena studies and time trials" });
  await atlas.getByText("Flight", { exact: true }).click();
  await atlas.getByRole("combobox").selectOption({ label: "Orbit" });
  await expect(atlas.getByRole("radio", { name: "Flight" })).toBeChecked();
  await expect(atlas.getByRole("img")).toHaveAttribute("src", /orbit-flight.webp$/);
  await expect(atlas.locator("figcaption")).toContainText("Slingshot");
  await page.getByRole("link", { name: "Back to the write-up" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The kick that turned a glide into flight");
});

test("every field kit collection uses local, readable artwork and game captures", async ({ page }) => {
  await page.goto("./writeups/kinetic-overcharge/field-kit/");
  const atlas = page.getByRole("combobox", { name: "Arena" });
  await expect(atlas.locator("option")).toHaveCount(10);
  const sources = new Set<string>();
  for (const section of await page.locator("section figure").all()) {
    const selector = section.getByRole("combobox");
    const count = await selector.locator("option").count();
    for (let i = 0; i < Math.max(1, count); i++) {
      if (count) await selector.selectOption({ index: i });
      const images = await section.locator("fieldset img").evaluateAll(async (items: HTMLImageElement[]) =>
        Promise.all(items.map(async (image) => {
          image.loading = "eager";
          await image.decode();
          return { path: new URL(image.src).pathname, width: image.naturalWidth };
        })));
      for (const { path, width } of images) {
        expect(path).toContain("/kinetic-overcharge/");
        expect(width, path).toBeGreaterThanOrEqual(1000);
        sources.add(path);
      }
    }
  }
  expect(sources.size).toBeGreaterThanOrEqual(60);
});

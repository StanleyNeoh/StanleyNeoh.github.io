import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 360, height: 760 } });

test("changing the limit separates the actual order gate from the proposed price check", async ({ page }) => {
  await page.goto("./writeups/cpp-orderbook/");
  const race = page.getByRole("figure", { name: "Two orders on an empty book" });
  const result = race.getByRole("status");
  await expect(result).toContainText("Missed trade");
  await race.getByRole("button", { name: "Side gate" }).click();
  await expect(result).toContainText("One trade at 100");
  await race.getByRole("button", { name: "Sell at 101" }).click();
  await expect(result).toContainText("seller waited");
  await race.getByRole("button", { name: "Price idea" }).click();
  await expect(result).toContainText("can overlap");
  await race.getByRole("button", { name: "Sell at 100" }).click();
  await expect(result).toContainText("One trade at 100");
});

test("the routing illustration shows both choices and the equal-cost threshold", async ({ page }) => {
  await page.goto("./writeups/alwayspcn/");
  const diagram = page.getByRole("figure", { name: "A choice between two routes" });
  const weight = diagram.getByRole("slider", { name: /Road weight/ });
  await expect(diagram.getByRole("status")).toContainText("4 km connector");
  await weight.press("ArrowLeft");
  await expect(weight).toHaveValue("2.45");
  for (let i = 0; i < 9; i++) await weight.press("ArrowLeft");
  await expect(weight).toHaveValue("2");
  await expect(diagram.getByRole("status")).toContainText("Same cost");
  await weight.press("Home");
  await expect(weight).toHaveValue("0.1");
  await expect(diagram.getByRole("status")).toContainText("1 km road");
  await weight.press("End");
  await expect(weight).toHaveValue("5");
  await expect(diagram.getByRole("status")).toContainText("4 km connector");
});

test("the aim illustration returns to the starting point with perfect aim", async ({ page }) => {
  await page.goto("./writeups/kinetic-overcharge/");
  const diagram = page.getByRole("figure", { name: "Five steps out and back" });
  const angle = diagram.getByRole("slider", { name: /Aim off target/ });
  await angle.press("Home");
  await expect(diagram.getByRole("status")).toContainText("0.00 steps");
  await angle.press("End");
  await expect(diagram.getByRole("status")).toContainText("Outside the circle");
});

test("the ROM trace reads the fifth instruction and the original logo", async ({ page }) => {
  await page.goto("./writeups/chip8/");
  const trace = page.getByRole("figure", { name: /First five instructions/ });
  await trace.getByRole("button", { name: /0x202/ }).click();
  await expect(trace).toContainText("Next 0x204");
  await expect(trace).toContainText("I = 0x22A");
  await expect(trace.getByRole("img")).toHaveAccessibleName(/empty area/);
  await trace.getByRole("button", { name: /0x208/ }).click();
  await expect(trace).toContainText("V0 = 12 · V1 = 8");
  await expect(trace.getByRole("img")).toHaveAccessibleName(/first eight-pixel-wide strip/);
  await expect(page.locator(".photo img")).toHaveAttribute("src", /\/chip8\/ibm-logo.png$/);
});

test("the Connect Four figure fits a narrow screen even if its screenshot fails to load", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.route("**/sdl2-minis/connect-four.png", (route) => route.fulfill({ status: 404 }));
  await page.goto("./writeups/sdl2-minis/");
  const image = page.getByRole("img", { name: /Connect Four bot/ });
  await image.scrollIntoViewIfNeeded();
  await expect(image).toHaveJSProperty("complete", true);
  await expect(image).toHaveJSProperty("naturalWidth", 0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("Cu-Dna compares the same implementations across both GPU partitions", async ({ page }) => {
  await page.goto("./writeups/cu-dna/");
  await expect(page.locator(".article-heading")).toContainText("CUDA");
  await expect(page.locator(".article-copy")).toContainText("CS3211");
  const chart = page.getByRole("figure", { name: "Cu-Dna benchmark runtimes" });
  await expect(chart.locator(".timing-row > span:last-child")).toHaveText(
    ["4.33 s", "0.70 s", "7.09 s", "2.65 s", "110.29 s", "112.17 s"]);
  await chart.getByRole("button", { name: "H100" }).click();
  await expect(chart.locator(".timing-row > span:last-child")).toHaveText(
    ["4.17 s", "0.68 s", "4.74 s", "1.20 s", "21.61 s", "27.85 s"]);
  await page.locator(".article-copy").getByRole("link", { name: "DFT String" }).click();
  await expect(page).toHaveURL(/\/writeups\/dft-string\/?$/);
});

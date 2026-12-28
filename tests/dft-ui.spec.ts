import { expect, test, type Locator } from "@playwright/test";

async function setRange(control: Locator, value: number) {
  await control.evaluate((input: HTMLInputElement, next) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, String(next));
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
  await expect(control).toHaveValue(String(value));
}

test.beforeEach(async ({ page }) => {
  await page.goto("./writeups/dft-string/");
  await expect(page.locator(".search-summary")).toBeVisible();
});

test("one edit updates the search, per-letter comparison, products and final score", async ({ page }) => {
  const matches = page.locator(".match-count");
  const tally = page.locator(".combined .lab-formula");
  await expect(matches).toContainText("2 matches");
  await expect(page.locator(".score-readout")).toContainText("ACA");
  await expect(tally).toContainText("A[7] − 2B[7] + C");
  await page.getByRole("button", { name: "Next offset" }).click();
  await expect(page.locator(".score-readout")).toContainText("Score 25");
  await expect(page.getByRole("slider", { name: "Final offset" })).toHaveValue("4");
  await expect(page.getByRole("figure", { name: "Letter by letter" }).locator("output.lab-formula")).toContainText("= 9");
  await expect(tally).toContainText("41 − 2 × 9 + 2 = 25");
  await page.getByRole("button", { name: "Pattern position 3, A", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "Pattern" })).toHaveValue("A??");
  await expect(tally).toContainText("= 9");
  await page.getByRole("button", { name: "Pattern position 3, wildcard" }).click();
  await expect(page.getByRole("textbox", { name: "Pattern" })).toHaveValue("A?A");
  await page.getByRole("button", { name: "Jump to match at offset 3" }).click();
  await page.getByRole("button", { name: "Pattern position 2, wildcard" }).click();
  await expect(page.getByRole("textbox", { name: "Pattern" })).toHaveValue("ACA");
  await expect(matches).toContainText("1 match");
  await setRange(page.getByRole("slider", { name: "Final offset" }), 5);
  await expect(tally).toContainText("= 4");
  await page.getByRole("button", { name: "Next match" }).click();
  await expect(tally).toContainText("= 0");
  await expect(page.getByRole("slider", { name: "Text offset" })).toHaveValue("3");
  await expect(page.locator(".spectrum-control").first()).toHaveText(/N = 16/);
});

test("padding, forward transform, complex product and inverse are interactive and linked", async ({ page }) => {
  const get = (name: string) => page.getByRole("slider", { name, exact: true });
  const plot = page.locator(".spectrum-plot");
  const rings = page.locator(".spectrum-plot polygon").first();
  const original = await rings.getAttribute("points");
  await plot.press("ArrowRight");
  await expect(rings).not.toHaveAttribute("points", original!);
  await page.getByRole("button", { name: "Reset spectrum" }).click();
  await expect(rings).toHaveAttribute("points", original!);
  await page.getByRole("button", { name: "Half length" }).click();
  await expect(page.locator(".padding-lab figcaption")).toContainText("5 coefficients wrap");
  await setRange(get("Transform length"), 13);
  await expect(page.locator(".padding-lab figcaption")).toContainText("All coefficients fit");
  await setRange(get("Root index"), 4);
  await expect(get("Product root")).toHaveValue("4");
  await expect(get("Forward root")).toHaveValue("4");
  await expect(page.locator(".spectrum-values")).toContainText("P(z) = 0");
  await expect(page.locator(".factor").last().locator(".font-mono")).toHaveText("0");
  await setRange(get("Forward DFT terms"), 1);
  const forward = page.getByRole("figure", { name: "Forward DFT" });
  await expect(forward.locator("dd").nth(1)).toHaveText("1");
  await setRange(get("Forward DFT terms"), 3);
  await expect(forward.locator("dd").nth(1)).toHaveText("0");
  const inverse = page.getByRole("figure", { name: "Inverse DFT" });
  await expect(inverse.locator("dl")).toContainText("A[7]");
  await expect(inverse.locator("dd").last()).toHaveText("2");
  await page.locator(".multiplication").getByRole("button", { name: /B =/ }).click();
  await expect(inverse.locator("dl")).toContainText("B[7]");
  await setRange(get("Inverse offset"), 4);
  await expect(inverse.locator("dd").last()).toHaveText("9");
  await setRange(get("Inverse DFT terms"), 0);
  await expect(inverse.locator("dd").last()).toHaveText("0");
  await setRange(get("FFT stage"), 2);
  await setRange(get("FFT input row"), 7);
  await expect(page.locator(".butterfly-explorer")).toContainText("4 affected values");
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(get("FFT stage")).toHaveValue("4");
  await expect(get("Inverse DFT terms")).toHaveValue("16");
  await expect(get("Root index")).toHaveValue("2");
});

test("scan, trace and edge cases work on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const text = page.getByRole("textbox", { name: "Text", exact: true });
  const pattern = page.getByRole("textbox", { name: "Pattern", exact: true });
  await page.getByRole("button", { name: "Scan", exact: true }).click();
  await expect(page.getByRole("slider", { name: "Text offset" })).not.toHaveValue("3");
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await page.locator(".trace summary").click();
  const select = page.getByRole("combobox", { name: "Calculation step" });
  await page.getByRole("button", { name: "Next rows" }).click();
  await expect(page.locator(".trace-pages")).toContainText("9–16 of 16");
  for (const step of ["first", "second", "scores"]) {
    await select.selectOption(step);
    await expect(page.locator(".trace-pages")).toContainText("1–8");
  }
  await expect(page.locator(".trace tbody tr[data-match]")).toHaveCount(2);
  await text.fill("");
  await expect(page.locator(".match-count")).toContainText("Enter both");
  await text.fill("A");
  await expect(page.locator(".match-count")).toContainText("longer than the text");
  await pattern.fill("?");
  await expect(page.locator(".match-count")).toContainText("1 match");
  await expect(page.getByRole("button", { name: "Scan", exact: true })).toBeDisabled();
  await expect(page.locator(".article-copy")).toContainText("one-point FFT");
  await text.fill("🌎H🌎J🌎");
  await pattern.fill("🌎?🌎");
  await expect(page.locator(".match-count")).toContainText("2 matches");
  await text.fill("x".repeat(1050));
  await pattern.fill("?".repeat(1024));
  await expect(text).toHaveValue("x".repeat(1024));
  await expect(page.locator(".search-summary")).toContainText("1 match");
  await expect(page.locator(".spectrum-plot")).not.toContainText("NaN");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(pattern).toHaveValue("A?A");
  await expect(page.getByRole("combobox", { name: "Calculation step" })).toHaveCount(0);
});

test("the step menu keeps the reader in place while editing an example", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 840 });
  const menu = page.getByRole("navigation", { name: "In this write-up" });
  await menu.getByText("Contents").click();
  await menu.getByRole("link", { name: "5. Forward DFT" }).click();
  await expect(page).toHaveURL(/#forward-dft$/);
  await expect(menu.locator("summary")).toContainText("5/9");
  await expect(page.locator("#forward-dft")).toBeInViewport();
  const modal = page.getByRole("dialog");
  await menu.getByRole("button", { name: "Edit inputs" }).click();
  await expect(modal).toBeVisible();
  await modal.getByRole("textbox", { name: "Text", exact: true }).fill("AB");
  await expect(modal.getByRole("button", { name: "Apply" })).toBeDisabled();
  await modal.getByRole("textbox", { name: "Text", exact: true }).fill("BAB");
  await modal.getByRole("textbox", { name: "Pattern", exact: true }).fill("B?B");
  await modal.getByRole("button", { name: "Apply" }).click();
  await expect(modal).not.toBeVisible();
  await expect(page.locator("#forward-dft")).toBeInViewport();
  await expect(page.locator(".match-count")).toContainText("1 match");
  await expect(page.getByRole("slider", { name: "Forward DFT terms" })).toHaveValue("8");
  await menu.getByRole("button", { name: "Edit inputs" }).click();
  await modal.getByRole("button", { name: "Use sample" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("textbox", { name: "Pattern" })).toHaveValue("B?B");
});

test("DFT playback can pause, resume and show the polar product", async ({ page }) => {
  const forward = page.getByRole("slider", { name: "Forward DFT terms" });
  const start = page.getByRole("button", { name: "Play Forward DFT terms" });
  await start.click();
  await expect(forward).not.toHaveValue("16");
  await page.getByRole("button", { name: "Pause Forward DFT terms" }).click();
  await expect(start).toBeVisible();
  await start.click();
  await expect(forward).toHaveValue("16");
  await page.getByRole("checkbox", { name: "Show magnitudes and angles" }).check();
  await expect(page.locator(".factor").first()).toContainText("∠ 45°");
  await page.getByRole("button", { name: "Play Product root" }).click();
  await expect(page.getByRole("slider", { name: "Product root" })).not.toHaveValue("2");
  await page.getByRole("button", { name: "Pause Product root" }).click();
  await page.getByRole("button", { name: "Play Inverse DFT terms" }).click();
  await expect(page.getByRole("slider", { name: "Inverse DFT terms" })).not.toHaveValue("16");
  await page.getByRole("button", { name: "Play FFT stage" }).click();
  await expect(page.getByRole("slider", { name: "FFT stage" })).not.toHaveValue("4");
});

test("keyboard users can move through pattern tiles in one tab stop", async ({ page }) => {
  const toolbar = page.getByRole("toolbar", { name: /Pattern tiles/ });
  const tiles = toolbar.getByRole("button");
  await tiles.first().focus();
  await page.keyboard.press("End");
  await expect(tiles.last()).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Space");
  await expect(page.getByRole("textbox", { name: "Pattern" })).toHaveValue("ACA");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("slider", { name: "Text offset" })).toBeFocused();
  await page.getByRole("textbox", { name: "Text", exact: true }).fill("???");
  await page.getByRole("textbox", { name: "Pattern" }).fill("???");
  await expect(tiles.first()).toBeDisabled();
  await expect(page.locator(".match-count")).toContainText("1 match");
});

test("the last step stays selected when a tall screen reaches the end of the article", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1200 });
  const menu = page.getByRole("navigation", { name: "In this write-up" });
  await menu.locator("summary").click();
  await menu.getByRole("link", { name: "9. Check one offset" }).click();
  await expect(menu.locator("summary")).toContainText("9/9");
  await expect(page.locator(".combined")).toBeInViewport();
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(menu.locator("summary")).toHaveText("Contents");
});

test("the step menu remains usable in landscape on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 850, height: 390 });
  const menu = page.getByRole("navigation", { name: "In this write-up" });
  await menu.locator("summary").click();
  await menu.getByRole("link", { name: "7. Inverse DFT" }).click();
  await expect(menu.locator("summary")).toContainText("7/9");
  await expect(menu).toBeInViewport();
  await expect(page.locator("#inverse-dft")).toBeInViewport();
});

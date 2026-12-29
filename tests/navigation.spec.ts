import { expect, test } from "@playwright/test";

test("mobile navigation covers the area above it when the viewport shifts", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./writeups/dft-string/");
  await page.evaluate(() => document.fonts.ready);
  const header = page.locator(".site-header");
  await page.locator("#inverse-dft").evaluate((section) => section.scrollIntoView());
  await expect(header).toBeInViewport();
  const box = await header.boundingBox();
  expect(box?.y).toBe(0);
  expect((await page.locator(".step-nav").boundingBox())?.y).toBe(box?.height);

  // Simulate Safari shifting the bar below the top of the visible viewport.
  // Put a coloured strip above the scrolling figures and below the site header.
  await page.addStyleTag({ content: `
    .site-header { top: 34px; }
    main::after {
      content: "";
      position: fixed;
      inset: 0 0 auto;
      z-index: 20;
      height: 36px;
      background-color: var(--underlay);
    }
  ` });
  await expect.poll(async () => (await header.boundingBox())?.y).toBe(34);
  const strip = async (background: string) => {
    await page.locator("main").evaluate((main, color) => main.style.setProperty("--underlay", color), background);
    return page.screenshot({ clip: { x: 21, y: 0, width: 348, height: 36 }, scale: "css" });
  };
  for (const theme of ["light", "dark"]) {
    await page.locator("html").evaluate((root, value) => { root.dataset.theme = value; }, theme);
    const before = await strip("magenta");
    const after = await strip("lime");
    expect(before.equals(after), theme).toBe(true);
  }
});

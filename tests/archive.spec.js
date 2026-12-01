const { expect, test } = require("@playwright/test");

test("the archive recommends current Dezoomify and keeps bookmarked image addresses", async ({ page }) => {
  const image = "https://fixtures.test/deepzoom/image.dzi";
  await page.goto("/#" + image);
  const notice = page.getByRole("complementary", { name: "Legacy Dezoomify is archived" });
  await expect(notice).toBeInViewport();
  await expect(notice.getByRole("link", { name: "Open current Dezoomify" }))
    .toHaveAttribute("href", "https://dezoomify.ophir.dev/");
  await expect(page.locator("#url")).toHaveValue(image);
});

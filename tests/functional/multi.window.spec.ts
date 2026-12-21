import { test, expect } from "@playwright/test";

test("should open a new window and return to the parent", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/");
    await page.getByRole("link", { name: "Multiple Windows" }).click();

    const popupPromise = page.waitForEvent("popup");
    await page.getByRole("link", { name: "Click Here" }).click();
    const popup = await popupPromise;
    await expect(popup.getByRole("heading", { name: "New Window" })).toBeVisible();

    await page.bringToFront();
    await expect(page).toHaveURL("https://the-internet.herokuapp.com/windows");
});

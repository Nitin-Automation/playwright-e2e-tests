import { test, expect } from "@playwright/test";

test.describe("Login functionality", () => {
    test.beforeEach("Go to login page", async ({ page }) => {
        // Launch URL assert title and header
        await page.goto("https://katalon-demo-cura.herokuapp.com/");
        await expect(page).toHaveTitle("CURA Healthcare Service");
        await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");

        // click on the make appoinment
        await page.getByRole("link", { name: "Make Appointment" }).click();
        await expect(page.getByText("Please login to make")).toBeVisible();
    });

    test("Should login successfully", async ({ page }) => {
        // Successfull login
        await page.getByLabel("Username").fill("John Doe");
        await page.getByLabel("Password").fill("ThisIsNotAPassword");
        await page.getByRole("button", { name: "Login" }).click();

        //Assert a text
        await expect(page.locator("#btn-make-appointment")).toContainText("Make Appointment");
    });

    test("Should prevent login with invalid cred", async ({ page }) => {
        // Unsuccessfull login
        await page.getByLabel("Username").fill("John Smith");
        await page.getByLabel("Password").fill("ThisIsNotAPassword");
        await page.getByRole("button", { name: "Login" }).click();

        //Assert a error message
        await expect(page.locator("#login")).toContainText(
            "Login failed! Please ensure the username and password are valid.",
        );
    });
});

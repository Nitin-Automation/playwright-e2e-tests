import { test, expect } from "@playwright/test";
import { log } from "../helpers/logger.js";

test.describe("Make Appointment", () => {
    test.beforeEach("Login with valid creds", async ({ page }, testInfo) => {
        // 1. Launch URL and assert title and header
        const envConfig = testInfo.project.use as any;

        // Custom logs
        await log("info", `Launching the web app in ${envConfig.envName}`);

        await page.goto(envConfig.appURL);
        await expect(page).toHaveTitle("CURA Healthcare Service");
        await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");

        // 2. Click on the Make Appointment
        await page.getByRole("link", { name: "Make Appointment" }).click();
        await expect(page.getByText("Please login to make")).toBeVisible();

        // Successful login
        await page.getByLabel("Username").fill(process.env.TEST_USER_NAME);
        await page.getByLabel("Password").fill(process.env.TEST_PASSWORD);
        await page.getByRole("button", { name: "Login" }).click();

        // Assert a text
        await expect(page.locator("h2")).toContainText("Make Appointment");
        await log("info", "The login is successful...");
    });

    test("shows the appointment form after login", async ({ page }) => {
        await expect(page.getByLabel("Facility")).toBeVisible();
        await expect(page.getByRole("button", { name: "Book Appointment" })).toBeVisible();
    });
});

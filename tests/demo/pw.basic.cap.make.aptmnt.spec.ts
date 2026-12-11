import { test, expect } from "@playwright/test";

test.describe("Make Appointment", () => {
    test.beforeEach("Login with valid credentials", async ({ page }, testInfo) => {
        // Launch URL assert title and header
        await page.goto("https://katalon-demo-cura.herokuapp.com/");
        await expect(page).toHaveTitle("CURA Healthcare Service");
        await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");

        // click on the make appoinment
        await page.getByRole("link", { name: "Make Appointment" }).click();
        await expect(page.getByText("Please login to make")).toBeVisible();

        // Successfull login
        await page.getByLabel("Username").fill("John Doe");
        await page.getByLabel("Password").fill("ThisIsNotAPassword");
        await page.getByRole("button", { name: "Login" }).click();

        /**
         * Add custom screenshot at test scope level
         * @TODO: Add this as a helper function
         */

        let capFullscreenshot = await page.screenshot({ fullPage: true });
        await testInfo.attach("Login Paage", {
            body: capFullscreenshot,
            contentType: "image/png",
        });

        //Assert a text
        await expect(page.locator("#btn-make-appointment")).toContainText("Make Appointment");
    });
    test("Make appointment with non - default values", async ({ page }) => {
        //Dropdown
        await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");

        // checkbox
        await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).check();

        //radiobutton
        await page.getByRole("radio", { name: "Medicaid" }).check();

        // date field
        await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
        await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill("31/12/2026");
        await page.getByRole("cell", { name: "31" }).click();

        // comment text box
        await page.getByRole("textbox", { name: "Comment" }).click();
        await page.getByRole("textbox", { name: "Comment" }).fill("This is the multiline comment \nin the playwright");

        // Button
        await page.getByRole("button", { name: "Book Appointment" }).click();

        //Assertion
        await expect(page.locator("h2")).toContainText("Appointment Confirmation");
        await expect(page.getByRole("link", { name: "Go to Homepage" })).toBeVisible();
    });
    test("Make appointment with default values", async ({ page }) => {
        //Dropdown
        await page.getByLabel("Facility").selectOption("Tokyo CURA Healthcare Center");

        // checkbox
        await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).uncheck();

        //radiobutton
        await page.getByRole("radio", { name: "Medicare" }).check();

        // date field
        await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
        await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill("25/12/2026");
        //await page.getByRole("cell", { name: "25" }).click();

        // comment text box
        await page.getByRole("textbox", { name: "Comment" }).click();
        await page.getByRole("textbox", { name: "Comment" }).fill("This is the test comment");

        // Button
        await page.getByRole("button", { name: "Book Appointment" }).click();

        //Assertion
        await expect(page.locator("#facility")).toContainText("Tokyo CURA Healthcare Center");
        await expect(page.locator("#summary")).toContainText(
            "Please be informed that your appointment has been booked as following:",
        );
        await expect(page.getByRole("link", { name: "Go to Homepage" })).toBeVisible();
    });
});

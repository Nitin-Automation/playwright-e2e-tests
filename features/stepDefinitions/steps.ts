import { After, Given, setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { expect, type Browser, type BrowserContext, type Page, chromium } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();
setDefaultTimeout(30_000);

const appUrl = "https://katalon-demo-cura.herokuapp.com/";

let browser: Browser;
let context: BrowserContext;
let page: Page;

After(async function () {
    await context?.close();
    await browser?.close();
});

Given("User is login with valid cedentials", async function () {
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();

    await page.goto(appUrl);
    await expect(page).toHaveTitle("CURA Healthcare Service");
    await page.getByRole("link", { name: "Make Appointment", exact: true }).click();
    await expect(page.getByText("Please login to make appointment.", { exact: true })).toBeVisible();

    await page.getByLabel("Username").fill(process.env.TEST_USER_NAME || "John Doe");
    await page.getByLabel("Password").fill(process.env.TEST_PASSWORD || "ThisIsNotAPassword");
    await page.getByRole("button", { name: "Login", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Make Appointment", exact: true })).toBeVisible();
});

When("Click on the make appointment button", async function () {
    const appointmentHeading = page.getByRole("heading", { name: "Make Appointment", exact: true });
    if (!(await appointmentHeading.isVisible())) {
        await page.getByRole("link", { name: "Make Appointment", exact: true }).click();
    }
    await expect(appointmentHeading).toBeVisible();
});

When("Select the facility from the dropdown", async function () {
    await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");
});

When("Select the healthcare program", async function () {
    await page.getByRole("radio", { name: "Medicaid", exact: true }).check();
});

When("Select the date from the calendar", async function () {
    const visitDate = page.getByRole("textbox", { name: "Visit Date (Required)", exact: true });
    await visitDate.click();
    await visitDate.fill("31/12/2026");
    await page.getByRole("cell", { name: "31", exact: true }).click();
});

When("Click on the book appointment button", async function () {
    await page.getByRole("button", { name: "Book Appointment", exact: true }).click();
});

Then("User should be able to see the appointment confirmation message", async function () {
    await expect(page.getByRole("heading", { name: "Appointment Confirmation", exact: true })).toBeVisible();
    await expect(
        page.getByText("Please be informed that your appointment has been booked as following:"),
    ).toBeVisible();
});

Then("User should be able to see the appointment details in the confirmation page", async function () {
    await expect(page.locator("#facility")).toHaveText("Hongkong CURA Healthcare Center");
    await expect(page.locator("#program")).toHaveText("Medicaid");
    await expect(page.locator("#visit_date")).toHaveText("31/12/2026");
});

Then("User should be able to see the appointment details in the history page", async function () {
    await page.locator("#menu-toggle").click();
    await page.getByRole("link", { name: "History", exact: true }).click();

    await expect(page.getByRole("heading", { name: "History", exact: true })).toBeVisible();
    await expect(page.locator("#history").getByText("Hongkong CURA Healthcare Center", { exact: true })).toBeVisible();
    await expect(page.locator("#history").getByText("Medicaid", { exact: true })).toBeVisible();
    await expect(page.locator("#history").getByText("31/12/2026", { exact: true })).toBeVisible();
});

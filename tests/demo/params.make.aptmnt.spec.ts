import { test, expect } from "@playwright/test";

import TestData from "../../data/test-data";

const makeApptTestData = TestData.makeAppointmentTestData();
//Access the data

for (const apptData of makeApptTestData) {
    test.describe("Make Appointment", () => {
        test.beforeEach("Login with valid credentials", async ({ page }) => {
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

            // Get login cookies
            const loginCookies = await page.context().cookies();
            process.env.LOGIN_COOKIES = JSON.stringify(loginCookies);

            //Assert a text
            await expect(page.locator("#btn-make-appointment")).toContainText("Make Appointment");
        });
        test(`${apptData.testId}: Make appointment with non - default values`, async ({ page }) => {
            //Dropdown
            await page.getByLabel("Facility").selectOption(apptData.facility);

            // checkbox
            await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).check();

            //radiobutton
            await page.getByText(apptData.hcp).click();

            // date field
            await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
            await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill(apptData.visitdate);
            await page.getByRole("textbox", { name: "Visit Date (Required)" }).press("Enter");

            // comment text box
            await page.getByRole("textbox", { name: "Comment" }).click();
            await page
                .getByRole("textbox", { name: "Comment" })
                .fill("This is the multiline comment \nin the playwright");

            // Button
            await page.getByRole("button", { name: "Book Appointment" }).click();

            //Assertion
            await expect(page.locator("h2")).toContainText("Appointment Confirmation");
            await expect(page.getByRole("link", { name: "Go to Homepage" })).toBeVisible();
        });
        test(`${apptData.testId}: Make appointment with default values`, async ({ page }) => {
            // Access the login cookies
            console.log(`>> login cookies: ${process.env.LOGIN_COOKIES}`);

            //Dropdown
            await page.getByLabel("Facility").selectOption("Tokyo CURA Healthcare Center");

            // checkbox
            await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).uncheck();

            //radiobutton
            await page.getByRole("radio", { name: "Medicare" }).check();

            // date field
            await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
            await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill("25/12/2026");
            await page.getByRole("textbox", { name: "Visit Date (Required)" }).press("Enter");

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
}

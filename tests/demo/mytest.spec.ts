import { test, expect } from "@playwright/test";
import { compressGzip } from "node:zlib/iter";
import constants from "../../data/constants.json";

test("Should load homepage with correct title", async ({ page }) => {
    // 1. Go to the home page
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    // 2. Assert if the title is correct
    await expect(page).toHaveTitle("CURA Healthcare Service");

    // 3. Assert header text
    await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
});

test("Should demo locators", async ({ page }) => {
    // ✅ `page.getBy*()` and `page.locator()` methods returns the `locator` object
    // ✅ The above methods not to be `awaited`
    // ✅ The type of locator is an `object`
    // ✅ Locators are LAZY until an action is fired on them

    // 1. Launch URL
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    // 2. Click on the Make Appointment
    let makeAppmtBtn = page.getByRole("link", { name: "Make Appointmant" });
    // console.log(`>> The type of locator: ${typeof makeAppmtBtn}, The value of the locator is: ${JSON.stringify(m...
    await makeAppmtBtn.click();
    // await expect(page.getByText("Please login to make")).toBeVisible();

    await page.getByRole("heading", { name: "We Care About Your Health" }).isVisible();

    await page.getByRole("link", { name: "Make Appointment" }).click();
});

test("Should demo config file", async ({ page }, testInfo) => {
    console.log(`>> config at run time: ${JSON.stringify(testInfo.config)}`);
});

test("Should demo fixtures browserName", async ({ page, browserName }, testInfo) => {
    console.log(`>> The test runs on: ${browserName}`);
});

test("Should demo fixtures request", async ({ request }, testInfo) => {
    request.post;
});

test.only("Should demo constant data", async ({ request }, testInfo) => {
    console.log(`>> Constants data: ${JSON.stringify(constants.STATUSCODES)}`);
});

import { test, expect } from "@playwright/test";

/**
 * Scenario:
 * 1. Login as a standard user
 * 2. Get a list of products with its price
 * 3. Assert that all products have non zero value
 */

test.describe("Inventry feature", () => {
    test.beforeEach("Login with valid credentials", async ({ page }) => {
        // Launch the URL
        await page.goto("https://www.saucedemo.com/");

        // Login
        await page.locator('[data-test="username"]').fill("standard_user");
        await page.locator('[data-test="password"]').fill("secret_sauce");
        await page.locator('[data-test="login-button"]').click();

        //Assretion
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await expect(page.locator('[data-test="title"]')).toBeVisible();
        await expect(page.locator('[data-test="primary-header"]')).toMatchAriaSnapshot(`- text: Swag Labs`);
    });
    test("Should confirmed all the prices are non zero values", async ({ page }) => {
        // Get a list of products
        let productsElms = page.locator(".inventory_item");
        await expect(productsElms).toHaveCount(6);

        // Get product name and prices
        let totalProducts = await productsElms.count();

        let priceArr = [];

        for (let i = 0; i < totalProducts; i++) {
            let eleNode = productsElms.nth(i);

            // Product name
            let productName = await eleNode.locator(".inventory_item_name").innerText();

            // Price
            let price = await eleNode.locator(".inventory_item_price").innerText();
            priceArr.push(price);

            // Print the results
            console.log(`Product: ${productName}, price: ${price}`);
        }
        console.log(`Original price array: ${priceArr}`);

        /**
         * Original price array: [$29.99,$9.99,$15.99,$49.99,$7.99,$15.99]
         * 1. replace all $ with ""
         * 2. compair thr pricrwhich should be > 0
         *
         */
        let priceArrNum = priceArr.map((item) => parseFloat(item.replace("$", "")));
        console.log(`>> Modified arr: ${priceArrNum}`);

        let priceArrWithInvalidVals = priceArrNum.filter((item) => item <= 0);

        if (priceArrWithInvalidVals.length > 0) {
            console.log(`ERROR: Zero price values found, ${priceArrWithInvalidVals}`);
        } else {
            console.log(`INFO: All prices are non-zero vlaues`);
        }

        expect(priceArrWithInvalidVals).toHaveLength(0);
    });
});

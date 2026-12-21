import { expect, type Locator, type Page } from "@playwright/test";
import { log } from "../helpers/logger.js";

export default class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /* All reusable actions */
    async navigateTo(path: string) {
        await log("info", `Navigating to the path: ${path}`);
        await this.page.goto(path);
    }

    /** Click action */
    async click(ele: Locator) {
        try {
            await expect(ele).toBeVisible({ timeout: 10_000 });
            await ele.click();
        } catch (error) {
            await log("error", `Failed to click element: ${ele.toString()}, original error: ${error}`);
            throw error;
        }
    }

    /** Type action */
    async typeInto(ele: Locator, text: string) {
        try {
            // Code is collapsed in the screenshot
        } catch (error) {
            // Code is collapsed in the screenshot
        }
    }
}

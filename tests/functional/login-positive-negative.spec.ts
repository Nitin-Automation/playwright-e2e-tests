// spec: tests/functional/login-test-plan.md
// seed: seed.spec.ts

import { expect, test } from "@playwright/test";
import { loginTestData } from "../../data/login.data.js";
import LoginPage from "../page-objects/login.page.js";

test.describe("Login", () => {
    test("Positive and negative login scenarios", async ({ page }) => {
        const loginPage = new LoginPage(page);

        // 1. Open the application in a fresh browser context and verify the page title.
        await loginPage.openApplication(loginTestData.baseUrl);
        await expect(page).toHaveTitle(loginTestData.pageTitle);

        // 2. Select Make Appointment to open the login form and verify the login controls.
        await loginPage.openLoginForm();
        await expect(loginPage.loginPrompt).toHaveText(loginTestData.loginPrompt);
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();

        // 3. Enter valid demo credentials, select Login, and verify authenticated content.
        await loginPage.login(loginTestData.validCredentials.username, loginTestData.validCredentials.password);
        await expect(page).toHaveURL(/#appointment$/);
        await expect(loginPage.appointmentHeading).toBeVisible();
        for (const navigationLink of loginTestData.authenticatedNavigation) {
            await expect(loginPage.authenticatedNavigationLink(navigationLink)).toBeVisible();
        }

        // 4. Log out, reject an unknown username, and verify the failure state.
        await loginPage.logout(loginTestData.baseUrl);
        await loginPage.openLoginForm();
        await loginPage.login(loginTestData.invalidCredentials.username, loginTestData.invalidCredentials.password);
        await expect(page).toHaveURL(/profile\.php#login$/);
        await expect(loginPage.loginPanel).toContainText(loginTestData.loginFailureMessage);
        await expect(loginPage.appointmentHeading).not.toBeVisible();
        await expect(loginPage.authenticatedNavigationLink("Logout")).not.toBeVisible();
    });
});

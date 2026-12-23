import { type Locator, type Page } from "@playwright/test";
import BasePage from "./base.page.js";

export default class LoginPage extends BasePage {
    readonly loginPrompt: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly loginPanel: Locator;
    readonly appointmentHeading: Locator;

    constructor(page: Page) {
        super(page);
        this.loginPrompt = page.getByText("Please login to make appointment.", { exact: true });
        this.usernameInput = page.getByLabel("Username");
        this.passwordInput = page.getByLabel("Password");
        this.loginButton = page.getByRole("button", { name: "Login", exact: true });
        this.loginPanel = page.locator("#login");
        this.appointmentHeading = page.getByRole("heading", { name: "Make Appointment", exact: true });
    }

    async openApplication(baseUrl: string): Promise<void> {
        await this.navigateTo(baseUrl);
    }

    async openLoginForm(): Promise<void> {
        await this.click(this.page.getByRole("link", { name: "Make Appointment", exact: true }));
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.click(this.loginButton);
    }

    authenticatedNavigationLink(name: "History" | "Profile" | "Logout"): Locator {
        return this.page.getByRole("link", { name, exact: true });
    }

    async logout(baseUrl: string): Promise<void> {
        await this.navigateTo(`${baseUrl}authenticate.php?logout`);
        await this.navigateTo(baseUrl);
    }
}

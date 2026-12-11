import { FullConfig } from "@playwright/test";
import { exec } from "child_process";

export default async function globalTeardown(config: FullConfig) {
    console.log("[INFO]: Starting global teardown...");

    if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
        console.log("[INFO]: Local run detected.");
        console.log("[INFO]: Starting Allure report...");

        exec('start "" /B allure serve allure-results', (error, stdout, stderr) => {
            if (error) {
                console.error("[ERROR]: Allure failed:", error.message);
                return;
            }

            console.log("[INFO]: Allure command executed.");
        });
    }

    console.log("[INFO]: Global teardown completed.");
}

import { type FullConfig } from "@playwright/test";
import path from "path";
import fs from "fs";

/**# Instructions and Notes

## In this session...

### pseudo-code

1. [✅] Create a `global-setup.ts` file
2. [✅] As per the rule, export a single function that takes a config object
3. [✅] Delete allure reporter
   - [✅] Get the `allure-report` path
   - [✅] Use `path` module to get the path
   - [✅] Use `fs` native module's sync method `existsSync, rmSync` to delete files
4. [✅] Link it to `config` file
5. [✅] Run a simple test to confirm if allure results is deleted
6. [✅] Add a `RUNNER` in `.env`
7. [✅] Install `dotenv` package and load it in config file
8. [✅] Add a logic to delete only for `local` runs
9. [✅] Done 🎉
*/

export default async function globalSetup(config: FullConfig) {
    console.log(`[INFO]: Starting the global setup...`);

    if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
        console.log(`[INFO]: Detecting local runs...`);

        // Delete allure results
        const resultsDir = path.resolve(process.cwd(), "allure-results");

        console.log(`>> resultsDir: ${resultsDir}`);

        if (fs.existsSync(resultsDir)) {
            fs.rmSync(resultsDir, { recursive: true, force: true });
            console.log(`[INFO]: Allure results deleted for local run`);
        }
    }
    console.log(`[INFO]: Completed the global setup...`);

    // Set the login cookie global veriable

    process.env.LOGIN_COOKIES = undefined;
}

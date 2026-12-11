// import { test as base } from "@playwright/test";

// export type EnvConfig = {
//     envName: String;
//     appURL: String;
//     dbConfig: {};
// };

// export const test = base.extend<EnvConfig>({
//     // Define an option and provide a default value.
//     // We can later override it in the config.
//     envName: ["test", { option: true }],
//     appURL: ["<provide URL>", { option: true }],
//     dbConfig: [{}, { option: true }],
// });

import { test as base } from "@playwright/test";
export { expect } from "@playwright/test";

export type EnvConfig = {
    envName: string;
    appURL: string;
    dbConfig: {
        server?: string;
        dbName?: string;
        connectionString?: string;
    };
};

export const test = base.extend<EnvConfig>({
    envName: ["test", { option: true }],

    appURL: ["", { option: true }],

    dbConfig: [{}, { option: true }],
});

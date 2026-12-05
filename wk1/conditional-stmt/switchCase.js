/**
 * switch case
 */

let browser = "chromea";

switch (browser) {
  case "chrome":
    console.log(`>>> Running chrome browser <<<<`);
    break;
  case "firefox":
    console.log(`>>> Running firefox browser <<<<`);
    break;
  case "edge":
    console.log(`>>> Running edge browser <<<<`);
  default:
    console.log(`No valis browser: ${browser} is provided`);
}

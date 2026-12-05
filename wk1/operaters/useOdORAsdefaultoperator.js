/**
 * logical operator - || (OR)
 * 
 * use - to assign default values
 */

let targetBrowser = "firefox"     // if we pass null, undefined, 0 , false then it will ne always consider chrome browser
let browser = targetBrowser || "chrome"
console.log(browser);
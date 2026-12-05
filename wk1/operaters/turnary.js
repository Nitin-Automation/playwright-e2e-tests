/**
 * Turnary opearator (?)
 * @Syntax
 * <expression> ? "val1" : "val2"
 * Use case - set log level for different run environment
 */

// Basic use
let runner = "remote"
let loglevel = runner === "remote" ? "info" : "error"
console.log(loglevel);

// Advance use
let runner2 = "remote"
let loglevel2 = runner2 === "local" ? "info" : runner2 === "remote" ? "silent" : "Error"
console.log(loglevel2);
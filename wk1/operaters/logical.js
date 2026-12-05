/**
 * Logical Operators
 * 1. &&
 * 2. ||
 * 3. !
 * 
 *  Two main purposes
 * 1. In conditional statements (e.g - if ... else)
 * 2. To have a default value
 */

// && (AND) - Returns true only if both sides are true.
console.log(true && true);     // true
console.log(true && false);    // false
console.log(false && false);   // false

let age = 25;
let hasLicense = true;
console.log(age >= 18 && hasLicense);   // true


// || (OR) - Returns true if at least one side is true.
console.log(true || false);    // true
console.log(false || true);    // true
console.log(false || false);   // false

let isWeekend = false;
let isHoliday = true;
console.log(isWeekend || isHoliday);    // true

// ! (NOT) - Flips a boolean value.
console.log(!true);     // false
console.log(!false);    // true

let isLoggedIn = false;
console.log(!isLoggedIn);   // true
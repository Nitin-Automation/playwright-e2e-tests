/**
 * Comparison operator
 * 1. ==  (Checks only the value)
 * 2. === (strict equality operator: value + type)
 * 3. !=
 * 4. !==
 * 5. >
 * 6. >=
 * 7. <
 * 8. <=
 * @returns boolean
 *
 * @rule:
 * In most cases, if the two operands are not of the same type,
 * JavaScript attempts to convert them to an appropriate type for the comparison.
 * This behaviour generally results in comparing the operands numerically
 *
 *
 */

// Use csae 1: Strict equality (===, !==)
let a = 1
let b = 1
console.log(a == b);  //true
console.log(a === b);  // true


let c = "1"
let d = 1
console.log(c == d);  //true
console.log(c === d);  // false


let x = "One"
let y = 1
console.log(x == y);  //false
console.log(x === y);  // false

// strict not equal operator

let num1 = 1
let num2 = 2
console.log(num1 != num2);          //true
console.log(num1 !== num2);         //true

let num3 = "1"
let num4 = 2
console.log(num3 != num4);          //true
console.log(num3 !== num4);         //true

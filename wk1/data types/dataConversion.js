let val1 = "5"
let val2 = "5.5"

console.log(`The type of val1: ${typeof val1},  and the value is ${val1}`);  // string
console.log(`The type of val2: ${typeof val2}, and the value is ${val2}`);  // string

//Convert string to number and float
let numVal1 = parseInt(val1)
let numVal2 = parseFloat(val2)
console.log(`The type of numVal1: ${typeof numVal1}, and the value is ${numVal1}`);   //number
console.log(`The type of numVal2: ${typeof numVal2}, and the value is ${numVal2}`);   //number

//unary plus operator to convert from number to string data type
let numVal3 = +val1
let numVal4 = +val2
console.log(`The type of numVal3: ${typeof numVal3}, and the value is ${numVal3}`);   //number
console.log(`The type of numVal4: ${typeof numVal4}, and the value is ${numVal4}`);   //number

//convert to string data type
let str1 = numVal1.toString()
let str2 = numVal2.toString()
console.log(`The type of str1: ${typeof str1}, and the value is ${str1}`);   //string
console.log(`The type of str2: ${typeof str2}, and the value is ${str2}`);   //string

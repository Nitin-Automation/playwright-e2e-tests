 /**
  * Named Function--
 * @scenario
 * 1. function that returns a value
 * 2. function that does an action
 * 3. Calling function
 * 4. Any type of data can be provided and no type checking is done
 * 5. More or less args can be provided and -
 *    no check is performed on # number of parameter(s) Vs Number of args received
 * 6. Function name and typeof Operator
 *
 */

// 1. function that returns a value
function addTwoNum (num1, num2) {
    let sum = num1 + num2
    return sum
}

// 2. function that does an action
 function click(ele) {
    console.log(`Clicking the given ele: ${ele}`);
    // ele.click()
 }

// // 3. calling
// let total1 = addTwoNum(5,5)
// console.log(total1);
// click("loginBtn")

// 4. Any type of data can be provided and no type checking is done
 let total2 = addTwoNum("five", "five")
// let total2 = addTwoNum()
//let total2 = addTwoNum(5, 5, 5)

console.log(typeof addTwoNum);
console.log(typeof addTwoNum(2,2));
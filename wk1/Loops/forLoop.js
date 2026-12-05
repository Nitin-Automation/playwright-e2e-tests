/**
 * Standard for loop
 * Things to remember-
 * 1. Define the starting point
 * 2. Define end/exit condition
 * 3. Define increment/Decrement
 */

// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// for (let i = 100; i >= 90; i--) {
//   console.log(i);
// }

// Advance use case with an array

let arr = ["Apple", 10, "Orange", 20, "Banana", 30];
//console.log(arr.length);
let sum = 0;
for (let i = 0; i <= arr.length; i++) {
  //  console.log(arr[i]);
  let arrEle = arr[i]
  //   if(typeof arrEle === "number"){
  //       sum = sum + arrEle
  //   }
  if (typeof arrEle !== "number") continue
          sum = sum + arrEle
}
console.log("The sum of numbers is: " + sum);

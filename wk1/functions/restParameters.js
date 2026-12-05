"use strict";

/**
 * Rest parameter and arguments object
 *
 * @definition
 * 1. The rest param is denoted by ...<paramName>
 * The rest parameter syntax allows us to represent an indefinite number of arguments as an array
 *
 * 2. arguments object made available within the function body
 * 3. The arguments can be access by array-like notation arguments[i]
 * 4. It has a length property
 *
 */

function sum(num1, num2, ...numN) {
  console.log(arguments);
  console.log(arguments[2]); // 3
  console.log(arguments.length);
}
sum(4,5,6,12,123,3,2,5)


function add(num1,num2,...numN){
    let total = 0
    for(let i = 0; i<arguments.length; i++){
        total = total + arguments[i]
        //total += arguments[i]
    }
    return total
}

let val = add(10,20,30,40,50)
console.log(val);
//OR
console.log(add(10,20,30,40,50));
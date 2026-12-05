
/**
Variable rules:
1. Variable name should start with a letter, or underscore (_), or dollar sign ($)
2. System reserved keywords can't be used, e.g. if, else, throw, break
3. Variable names are case-sensitive
4. Can't have the same name for other types (e.g. function name, object name)
5. Multiple variables can be declared in a single line (separated by comma)
6. When you just declare a variable, the data type will be undefined
 */

let greeting = "Hello, World!";
console.log(greeting);

let _greeting = "Hello, World!";
console.log(_greeting);

let $greeting = "Hello, World!";
console.log($greeting);

//  function greeting(){
//     //throw an error like identifier is already declared
//     console.log(greeting);
// }

let greeting1 = "Hello, World!", greeting2 = "Good, Morning";
console.log(greeting1, greeting2);

// var, let const use cases
// let

let value = 10;
value = 20;
console.log(value);

let value1 = 30;
value1 = "Fourty";
console.log(value1);

//const 

const APP_URL = "https://abc.com";
//APP_URL = "https://abc111.com"
console.log(APP_URL);

// var bug ---> scopping

var count = 0;
if(true){
    var count = 10;
    console.log("The value count inside the block",count);
}
console.log("The value count outside the block",count);


let count1 = 0;
if(true){
    let count1 = 10;
    console.log("The value count inside the block",count1);
}
console.log("The value count outside the block",count1);

const count2 = 0;
if(true){
    const count2 = 10;
    console.log("The value count inside the block",count2);
}
console.log("The value count outside the block",count2);

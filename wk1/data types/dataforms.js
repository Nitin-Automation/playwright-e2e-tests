/**
 * A data can be represented in one os  the form:
 * 1. Literals
 * 2. Variables
 * 3. Expression
 */


//string
console.log("Hello");   //Literal Form
let  str = "Hello"      //Variable form
console.log(str);
console.log("Good " + "Morming");  // Expression form

//boolean
console.log(true);   // literal form
let bool = true      //Variable form
console.log(bool);
console.log(5 < 10); // Expression form
console.log(typeof(5 < 10));

// Functions

function sum(num1, num2){
    return num1 + num2;
}
sum(2, 2)
console.log(sum(2,2));
console.log(typeof(sum(2 ,2)));
/** 	Data type	Literal used in the code
1	string	'Hello', "Hello", `${str}, World!`
2	number	5, 5.5
3	boolean	true
4	Object	{}
5	Array	[]
6	Regexp	/abc/
7	undefined and null	let val1 (undefined), let tempObj = null */


// String
let str = 'Hello'
let str1 = "Hello"
let str2 =`${str}, world`  //this is called as template literals

// number
let num = 5
let num1 = 10.12

//boolean
let isInside = true

// Object
let obj = {}

// Array
let arr = []

//Regexp
let re = /abc/

// undefined, null
let name
let tempObj = null

console.log(`The type of str is: ${typeof str}`);
console.log(`The type of num is: ${typeof num}`);
console.log(`The type of num1 is: ${typeof num1}`);
console.log(`The type of boolean is: ${typeof isInside}`);
console.log(`The type of object is: ${typeof obj}`);
console.log(`The type of Array is: ${typeof arr}`);
console.log(`The type of regex is: ${typeof re}`);
console.log(`The type of undefined is: ${typeof name}`);
console.log(`The type of tempObj is: ${typeof tempObj}`);
/**
 * Arithmatic operator
 * +, -, *, /, %, ++, --, **
 * 
 */

let a = 5
let b = 2

let add = a + b 
console.log(add);

let sub = a - b
console.log(sub);

let mul = a * b
console.log(mul);

let div = a / b
console.log(div);

let mod = a % b
console.log(mod);


for(let i = 0; i<=10; i++){
    console.log(i);
}

for(let i=10; i>=0; i--){
    console.log(i);
}

//The ** operator is the exponentiation operator. It raises a number to a power: a ** b means "a to the power of b".

console.log(2 ** 3);    // 8   (2 × 2 × 2)
console.log(5 ** 2);    // 25  (5 squared)
console.log(10 ** 3);   // 1000
console.log(Math.pow(2, 4));  // 8

//User case: Unary plus

console.log("5" + 5);     // o/p = 55
console.log(+"5" + 5);    // o/p = 10  ---> converted strinf to number
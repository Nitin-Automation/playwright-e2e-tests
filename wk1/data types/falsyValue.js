/**
 * Falsy Values:
 * false 
 * undefoned
 * null
 * 0
 * NaN
 * "" Empty string
 */

let val = {}

if(val){
    console.log(`The given ${val} is truthy value...`);
}else{
    console.log(`The given ${val} is a false value...`);
}

let val2 = 5 + undefined
console.log(val2);

let val3 = 5 + null
console.log(val3);
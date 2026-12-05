/**
 * for...in and for...of loop
 * 
 * purpose-->
 * for...in  = to iterate object
 * for...of  = to iterate the array
 */

//for...in loop
let obj = {
    a : 10,
    b : 20,
    c : 30
}
for(let key in obj){
   // console.log(key);     // get all the kays 
      console.log(obj[key]); // get all the values
}


//for...of loop
let windows = ["Google", "Amazon", "YOutube"]

for(let ele of windows){
    console.log(ele);
}
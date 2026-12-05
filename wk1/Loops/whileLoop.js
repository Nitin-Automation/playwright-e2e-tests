/**
 * While loop -
 * When to use?
 * - Untill a condition is met (or when the end condition is not known)
 * - e.g- retry untill you get the response
 *
 * scenario:
 * waiting for an API response , retery max of 10 times
 */

//Syntax

let count = 1;
// while(true){
//     console.log(count);
//     if(count == 5) break;
//     count ++
// }

let isDataReturned = false;
// while(isDataReturned === false){
//     console.log(count);
//     if(count == 5){
//         isDataReturned = true;
//     }
//     count++
// }

while (isDataReturned === false && count <= 15) {
  console.log(count);
  count++;
}

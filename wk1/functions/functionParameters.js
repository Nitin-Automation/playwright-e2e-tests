/**
 * Function Parameters
 * 
 * @scenarios
 * 1. Default paramaters
 * 2. Passing undefined/falsy value if not known
 * 3. Passing premitives, object type as arg
 */

// Default Parameters

//  function greet(greeting = "Hello", name){
//     console.log(`${greeting}, ${name}`);
//  }
//  greet(undefined, "Nitin")
//  greet("Welcome","Ajay")


// 2. Passing undefined/falsy value if not known

// function printFullName(fname, mname, lname){
//     //console.log(`The full name is:  ${fname} ${mname} ${lname}`);
//     if(mname){
//         console.log(`The full name is:  ${fname} ${mname} ${lname}`);
//     }else{
//         console.log(`The full name is:  ${fname} ${lname}`);
//     }
// }

// printFullName("Aaradhya", "", "Lawakar" )

// 3. Passing premitives, object type as arg

function printFullName(PersonObj){
    console.log(`${PersonObj.fname} ${PersonObj.mname} ${PersonObj.lname}`);
}
printFullName({
    fname : "Aaradhya",
    mname : "Nitin",
    lname : "Lawakar"
})
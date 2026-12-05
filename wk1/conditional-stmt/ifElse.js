/**
 * Conditional statements use case
 * 1. just If statement
 */

//Use case 1: Handeling a random popup

let popupExist = true

if(popupExist === true){
    console.log("------Perform a click action--------");
}

if(popupExist){
    console.log("------Perform a click action--------");
}

if(popupExist === true)
    console.log("------Perform a click action--------");


// Use case 2: if NOT --> Checking for falsy values
let data = "test"
if(!data) {
    console.log("Valid data not provided");
}

// Use case 3: if .... else : if the file is exist read the file, else create the file

let fileExist = "Y"
if(fileExist === "Y"){
    console.log("read the file");
}else{
    console.log("Create the file");
}

// Use case 4: Nested If ..else statement

let err = "Validation error"
if(err === "Error"){
    console.log("Retry again");
} else if(err === "Assertation error"){
    console.log("Fale the test case");
} else if(err === "Validation error"){
    console.log("verify the test data file");
} else{
    console.log("Print the error message");
}

// Use case 5: if ...else [inner condition] - quering the database for test data

let isSuccess = false 
if(isSuccess === true){
    console.log("-----Storing the DB values-----");
} else{
    console.log("No data received");
    let errorCode = "ACCEPT"
    if(errorCode === "ACCEPT"){
        console.log("Continue the execution");
    }else{
        console.log("Fail the test");
    }
}

// Use case 6: if in for loop

for(let i = 1; i<=10; i++){
    if(i === 6){
        break
    }
    console.log(i);
}
console.log("continue the execution after the loop");
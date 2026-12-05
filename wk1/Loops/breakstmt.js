/**
 * Break statement
 * use case of break statement:
 * Switch to specific window
 */

let windows = ["Google", "Amazon", "Youtube"]

for(let i = 0; i <= windows.length; i++){
    let windowEle = windows[i]
    if (windowEle === "Youtube"){
        break;
    }
    console.log(windowEle);
}
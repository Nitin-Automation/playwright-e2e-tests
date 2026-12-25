let arr1: number[] = [1, 2, 3, 4, 5];
arr1.push(10, 20, 30); //push() is used insert the value into end of Array.
console.log("Push: " + arr1);

let arr2: number[] = [1, 2, 3, 4, 5];
arr2.pop(); //pop () : is used remove element from last.
console.log("Pop: " + arr2);

let arr3: number[] = [1, 2, 3, 4, 5];
arr3.shift(); //shift() : is used remove element from first.
console.log("Shift: " + arr3);

let arr4: number[] = [1, 2, 3, 4, 5];
arr4.unshift(100, 200); //unshift() : is used insert the value into first of Array.
console.log("Unshift: " + arr4);

let arr5: number[] = [1, 2, 3, 4, 5];
arr5.splice(2, 0, 300, 400); //splice() : is used insert the value into specific starting index of Array and modify the original array.
console.log("Splice: " + arr5);

let arr6: number[] = [1, 2, 3, 4, 5];
arr6.splice(3, 1); //splice() : is used remove the value from specific index of Array and modify the original array.
console.log("Splice: " + arr6);

let arr7: number[] = [1, 10, 3, 15, 5];
arr7.sort(); //sort() : is used sort the Array in ascending order.
console.log("Sort: " + arr7);

let arr8: number[] = [1, 2, 3, 4, 5];
arr8.reverse(); //reverse() : is used reverse the Array in descending order.
console.log("Reversed: " + arr8);

let arr9: number[] = [1, 2, 3, 4, 5];
let result = arr9.slice(1, 4); //slice() : is used to get the specific index of Array without changing original array.
console.log("Original: " + arr9);
console.log("Sliced: " + result);

let arr10: number[] = [1, 2, 3, 4, 5];
let isPresent = arr10.includes(3); //includes() : is used to check the specific value is present in Array or not and return a boolean value.
console.log("Is 3 present in arr10? " + isPresent);

let arr11: number[] = [1, 2, 3, 4, 5];
let index = arr11.indexOf(4); //indexOf() : is used to get the index of specific value in Array and return -1 if not present.
console.log("Index of 4 in arr11: " + index);

let arr12: number[] = [1, 2, 3, 4, 5, 4];
let lastIndexOf = arr12.lastIndexOf(4); //lastIndexOf() : is used to get the index of the last occurrence of specific value in Array and return -1 if not present.
console.log("Last index of 4 in arr12: " + lastIndexOf);

let arr13: number[] = [1, 2, 3, 4, 5];
let sum = arr13.reduce((acc, val) => acc + val, 0); //reduce() : is used to apply a function on each element of the Array and return a single value.
console.log("Sum of arr13: " + sum);

let arr14: number[] = [1, 2, 3, 4, 5];
let mul = arr14.reduce((acc, val) => acc * val, 1); //reduce() : is used to apply a function on each element of the Array and return a single value.
console.log("Product of arr14: " + mul);

let arr15: number[] = [1, 2, 3, 4, 5];
arr15.forEach((val) => console.log("Value: " + val)); //forEach() : is used to iterate over each element of the Array and perform a specific action.

let arr16: number[] = [1, 2, 3, 4, 5];
let doubled = arr16.map((val) => val * 2); //map() : is used to create a new Array by applying a function on each element of the original Array.
console.log("Doubled values: " + doubled);

let arr17: number[] = [1, 2, 3, 4, 5];
let evenValues = arr17.filter((val) => val % 2 === 0); //filter() : is used to create a new Array with elements that pass a specific condition.
console.log("Even values: " + evenValues);

let arr18: number[] = [1, 2, 3, 4, 5];
arr18.fill(0, 2, 4); //fill() : is used to fill the Array with a specific value from a start index to an end index.
console.log("Filled arr18: " + arr18);

let arr19: number[] = [0, 1, 2, 3, 4, 5];
arr19.copyWithin(0, 3, 5); //copyWithin() : is used to copy a sequence of elements within the Array to another position in the same Array.
console.log("CopyWithin arr19: " + arr19);

let arr20: number[] = [1, 2, 3, 4, 5];
let hasValuesGreaterThan3 = arr20.some((val) => val > 3); //some() : is used to check if at least one element in the Array passes a specific condition and return a boolean value.
console.log("Has values greater than 3: " + hasValuesGreaterThan3);

let arr21: number[] = [1, 2, 3, 4, 5];
let allValuesGreaterThan0 = arr21.every((val) => val > 0); //every() : is used to check if all elements in the Array pass a specific condition and return a boolean value.
console.log("All values greater than 0: " + allValuesGreaterThan0);

let arr22: number[] = [1, 5, 3, 4, 5];
arr22.sort((a, b) => a - b); //sort() : is used to sort the elements of the Array in ascending order.
console.log("Sorted arr22: " + arr22);

let arr23: number[] = [1, 2, 3, 4, 5];
arr23.sort((a, b) => b - a); //sort() : is used to sort the elements of the Array in descending order.
console.log("Sorted arr23 in descending order: " + arr23);

let arr25: string[] = ["banana", "apple", "cherry"];
//arr25.sort(); //sort() : is used to sort the elements of the Array in alphabetical order.
arr25.sort((a, b) => a.localeCompare(b)); // OR
console.log("Sorted arr25: " + arr25);

let arr26: string[] = ["banana", "apple", "cherry"];
arr26.sort((a, b) => b.localeCompare(a)); //sort() : is used to sort the elements of the Array in reverse alphabetical order.
console.log("Sorted arr26 in reverse alphabetical order: " + arr26);

let arr27: any[] = [1, "banana", 3, "apple", 5];
arr27.sort((a, b) => {
    if (typeof a === "number" && typeof b === "string") {
        return -1;
    }
    if (typeof a === "string" && typeof b === "number") {
        return 1;
    }
    return 0;
});
console.log("Sorted arr27: " + arr27);

let arr24: number[] = [1, 2, 3, 4, 5];
let maxValue = Math.max(...arr24);
console.log("Maximum value in arr24: " + maxValue);

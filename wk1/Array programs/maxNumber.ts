let array1: number[] = [1, 5, 2, 7, 3];

let max = array1[0];

for (let i = 0; i < array1.length; i++) {
    if (array1[i] > max) {
        max = array1[i];
    }
}
console.log("Maximum number in the array is: " + max);

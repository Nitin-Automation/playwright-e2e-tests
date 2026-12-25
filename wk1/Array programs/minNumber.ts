let array2: number[] = [1, 5, 2, 7, 3];

let min = array2[0];

for (let i = 0; i < array2.length; i++) {
    if (array2[i] < min) {
        min = array2[i];
    }
}
console.log("Minimum number in the array is: " + min);

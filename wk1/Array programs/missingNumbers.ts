// Find missing numbers

arr1 = [1, 9, 3, 5];
// 2, 4, 6, 7, 8

let array: number[] = [1, 9, 10, 3, 5];

array.sort((a, b) => a - b);
console.log(array);

for (let i = 0; i < array.length - 1; i++) {
    if (array[i + 1] - array[i] !== 1) {
        for (let j = array[i] + 1; j < array[i + 1]; j++) {
            console.log(j);
        }
    }
}

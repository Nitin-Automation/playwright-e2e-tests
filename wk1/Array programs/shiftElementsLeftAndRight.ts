let arr: number[] = [10, 0, 54, 100, 32, 43, 0, 100, 23, 0, 65, 100, 76, 100, 111];

let left = arr.filter((n) => n === 100);

let right = arr.filter((n) => n === 0);

let middle = arr.filter((n) => n !== 100 && n !== 0);

middle.sort((a, b) => a - b);

let result1 = [...left, ...middle, ...right];

console.log(result1);

let array3: number[] = [1, 5, 7, 10, 2];
// Ascending sort
array3.sort((a, b) => a - b);
console.log(array3);
console.log(array3.length);
console.log(array3[array3.length - 2]);

// descending sort
array3.sort((a, b) => b - a);
console.log(array3);
console.log(array3[1]);

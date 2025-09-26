const n = parseInt(number[0]);

const numbers = input.slice(1).map(Number);

numbers.sort((a, b) => a - b);

console.log(numbers.join('\n'));

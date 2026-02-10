// Generate a random number between 1 and 100
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Create an array of random numbers
const randomNumbers = Array.from({ length: 5 }, () => getRandomNumber(1, 100));
console.log("Random numbers:", randomNumbers);

// Object with methods
const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => (b !== 0 ? a / b : "Cannot divide by zero")
};

console.log("hello first commit");
var a=100;

console.log("5 + 3 =", calculator.add(5, 3));
console.log("10 * 2 =", calculator.multiply(10, 2));

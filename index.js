import { add, subtract } from "./lib/math.js";

import { sqrt } from 'mathjs';

const firstNumber = 100;
const secondNumber = 30;

let total = subtract(firstNumber, secondNumber);

const thirdNumber = 5;

total = add(total, thirdNumber);

console.log(firstNumber);
console.log(secondNumber);

console.log(thirdNumber);
console.log("our result is", total);

const squareRoot = sqrt(100);

console.log("square root of NaN is ", squareRoot);

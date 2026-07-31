const number1 = Number(prompt('Enter number 1:'));
const number2 = Number(prompt('Enter number 2:'));

const minNumber = Math.min(number1, number2);
const maxNumber = Math.max(number1, number2);

let sum1 = 0;
let current1 = minNumber;

while (current1 <= maxNumber) {
  sum1 += current1;
  current1++;
}
console.log(sum1);


let sum2 = 0;
let current2 = minNumber;

do {
  sum2 += current2;
  current2++;
} while (current2 <= maxNumber);

console.log(sum2);

let sum3 = 0;

for (let i = minNumber; i <= maxNumber; i++) {
  sum3 += i;
}

console.log(sum3);
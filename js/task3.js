const number1 = Number(prompt('Enter number 1:'));
const number2 = Number(prompt('Enter number 2:'));

const minNumber = Math.min(number1, number2);
const maxNumber = Math.max(number1, number2);

let sum = 0;
let current = minNumber;

while (current <= maxNumber) {
  sum += current;
  current++;
}
console.log(sum);

do {
  sum += current;
  current++;
} while (current <= maxNumber);

console.log(sum);

for (let i = minNumber; i <= maxNumber; i++) {
  sum += i;
}

console.log(sum);
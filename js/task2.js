let number1 = 10;

while (number1 <= 50) {
  if (number1 % 5 === 0) {
    console.log(number1);
  }
  number1++;
}

let number2 = 10;

do {
  if (number2 % 5 === 0) {
    console.log(number2);
  }
  number2++;
} while (number2 <= 50);

for (let i = 10; i <= 50; i++) {
  if (i % 5 === 0) {
    console.log(i);
  }
}

const hiddenNum = Math.floor(Math.random() * 20) + 1;

while (true) {
  const inputNum = prompt('Enter your number (1 - 20):');

  if (inputNum === null) {
    alert('Game Over');
    break;
  }

  const userNum = Number(inputNum);

  if (isNaN(userNum) || inputNum === '') {
    alert('Please enter Number!');
    continue;
  }

  if (userNum === hiddenNum) {
    alert('You Win!');
    break;
  }

  const difference = Math.abs(userNum - hiddenNum);

  if (difference <= 3) {
    alert('Hot!');
  } else {
    alert('Cold!');
  }
}

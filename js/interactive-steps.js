let totalSteps = 0;

while (true) {
  let input = prompt('Enter you steps count:');

  if (input === null || input.toLowerCase() === 'stop') {
    break;
  }

  let steps = Number(input);

  if (!isNaN(steps)) {
    totalSteps += steps;
  }
}

alert(`Total steps count: ${totalSteps}`);

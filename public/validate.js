const measurements = document.querySelectorAll('input[type="number"]');

for (const input of measurements) {
  input.addEventListener('input', () => {
    const value = input.valueAsNumber;
    const message = Number.isFinite(value) && value <= 0
      ? 'Enter a number greater than zero.'
      : '';
    input.setCustomValidity(message);
  });
}


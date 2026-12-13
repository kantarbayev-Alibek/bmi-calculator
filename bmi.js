function parsePositiveNumber(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }

  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
}

function classifyBmi(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', className: 'underweight' };
  if (bmi < 25) return { label: 'Normal weight', className: 'normal' };
  if (bmi < 30) return { label: 'Overweight', className: 'overweight' };
  return { label: 'Obese', className: 'obese' };
}

module.exports = { parsePositiveNumber, classifyBmi };


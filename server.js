const express = require('express');
const path = require('node:path');
const { parsePositiveNumber, classifyBmi } = require('./bmi');
const { renderPage } = require('./page');

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
  const weight = parsePositiveNumber(req.body?.weight);
  const height = parsePositiveNumber(req.body?.height);

  if (weight === null || height === null) {
    return res.status(400).send(renderPage({
      error: 'Enter a positive weight in kilograms and a positive height in meters.'
    }));
  }

  const bmi = weight / height / height;
  if (!Number.isFinite(bmi) || bmi <= 0) {
    return res.status(400).send(renderPage({
      error: 'That measurement is outside the range this calculator can handle.'
    }));
  }

  res.send(renderPage({ weight, height, bmi, category: classifyBmi(bmi) }));
});

app.listen(port, () => {
  console.log(`BMI Calculator running at http://localhost:${port}`);
});


function renderPage({ weight = '', height = '', bmi, category, error } = {}) {
  let feedback = '';

  if (error) {
    feedback = `<p class="feedback error" role="alert">${error}</p>`;
  } else if (category) {
    feedback = `<section class="feedback ${category.className}" aria-label="BMI result">
      <p>Your BMI</p>
      <p class="value">${bmi.toFixed(2)}</p>
      <p>${category.label}</p>
    </section>`;
  }

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
  <script src="/validate.js" defer></script>
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    <p class="intro">Enter your weight and height to calculate your body mass index.</p>
    <form action="/calculate-bmi" method="post">
      <div class="measurements">
        <label for="weight">Weight (kg)
          <input id="weight" name="weight" type="number" inputmode="decimal"
                 step="any" min="0" required placeholder="70" value="${weight}">
        </label>
        <label for="height">Height (m)
          <input id="height" name="height" type="number" inputmode="decimal"
                 step="any" min="0" required placeholder="1.75" value="${height}">
        </label>
      </div>
      <button type="submit">Calculate BMI</button>
    </form>
    ${feedback}
  </main>
</body>
</html>`;
}

module.exports = { renderPage };


document.getElementById("growth-form").addEventListener("submit", (e) => {
  e.preventDefault();

  // Get inputs
  const initialPopulation = parseFloat(document.getElementById("initial-population").value);
  const growthRate = parseFloat(document.getElementById("growth-rate").value);
  const timePeriod = parseFloat(document.getElementById("time-period").value);
  const steps = parseInt(document.getElementById("steps").value);

  // Validate inputs
  if (isNaN(initialPopulation) || isNaN(growthRate) || isNaN(timePeriod) || isNaN(steps)) {
    alert("Please enter valid inputs.");
    return;
  }

  // Calculate population growth
  const times = [];
  const populations = [];
  const dt = timePeriod / steps;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const population = initialPopulation * Math.exp(growthRate * t);
    times.push(t.toFixed(2)); // Time values
    populations.push(population.toFixed(2)); // Population values
  }

  // Display chart
  renderChart(times, populations);
});

function renderChart(times, populations) {
  const ctx = document.getElementById("growth-chart").getContext("2d");

  new Chart(ctx, {
    type: "line",
    data: {
      labels: times,
      datasets: [
        {
          label: "Population Over Time",
          data: populations,
          borderColor: "rgba(75, 192, 192, 1)",
          backgroundColor: "rgba(75, 192, 192, 0.2)",
          borderWidth: 2,
          tension: 0.3,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        x: {
          title: {
            display: true,
            text: "Time (Years)",
          },
        },
        y: {
          title: {
            display: true,
            text: "Population",
          },
        },
      },
    },
  });
}

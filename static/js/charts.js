let dashboardChart = null;
let analyticsChart = null;

function drawChart(canvasId, labels, values, existingChart, compact = false) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof Chart === "undefined") return existingChart;
  if (existingChart) existingChart.destroy();

  return new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "SGPA",
        data: values,
        borderColor: "#7163d7",
        backgroundColor: "rgba(113,99,215,.10)",
        fill: true,
        tension: .35,
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: "#7163d7"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 10, ticks: { stepSize: 2, color: "#999" }, grid: { color: "#f0f0f5" } },
        x: { ticks: { color: "#999" }, grid: { display: false } }
      }
    }
  });
}

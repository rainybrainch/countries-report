let currentMetric = 'gdp';
let chart = null;

// DOM 要素
const chartCanvas = document.getElementById('comparisonChart');
const chartTitle = document.getElementById('chartTitle');
const countriesGrid = document.getElementById('countriesGrid');
const metricButtons = document.querySelectorAll('.metric-btn');

// グラフ初期化
function initChart() {
  const ctx = chartCanvas.getContext('2d');

  if (chart) {
    chart.destroy();
  }

  const chartData = getChartData(currentMetric);

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: chartData.labels,
      datasets: [
        {
          label: metricLabels[currentMetric],
          data: chartData.values,
          backgroundColor: chartData.values.map((val) =>
            val < 0
              ? 'rgba(239, 68, 68, 0.8)'
              : 'rgba(102, 126, 234, 0.8)'
          ),
          borderColor: chartData.values.map((val) =>
            val < 0 ? 'rgb(239, 68, 68)' : 'rgb(102, 126, 234)'
          ),
          borderWidth: 2,
          borderRadius: 6,
          barThickness: 30,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          labels: {
            font: { size: 14, weight: 'bold' },
            padding: 20,
          },
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          cornerRadius: 6,
          titleFont: { size: 14, weight: 'bold' },
          bodyFont: { size: 13 },
          callbacks: {
            label: function (context) {
              return `${metricLabels[currentMetric]}: ${context.parsed.y}%`;
            },
          },
        },
      },
      scales: {
        x: {
          ticks: {
            font: { size: 12 },
          },
          grid: {
            display: false,
          },
        },
        y: {
          ticks: {
            font: { size: 12 },
            callback: function (value) {
              return value + '%';
            },
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.05)',
          },
        },
      },
    },
  });
}

// グラフデータ取得
function getChartData(metric) {
  const sorted = [...countriesData].sort(
    (a, b) => b[metric] - a[metric]
  );

  return {
    labels: sorted.map((c) => c.name),
    values: sorted.map((c) => c[metric]),
  };
}

// 国リスト表示
function renderCountriesGrid() {
  countriesGrid.innerHTML = countriesData
    .map(
      (country) => `
    <div class="country-card">
      <div class="country-flag">${country.flag}</div>
      <div class="country-name">${country.name}</div>
      <div class="country-gdp">GDP: ${country.gdp}%</div>
    </div>
  `
    )
    .join('');
}

// メトリック変更
metricButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    metricButtons.forEach((b) => b.classList.remove('active'));
    e.target.classList.add('active');

    currentMetric = e.target.dataset.metric;
    chartTitle.textContent = metricTitles[currentMetric];
    initChart();
  });
});

// 初期化
renderCountriesGrid();
initChart();

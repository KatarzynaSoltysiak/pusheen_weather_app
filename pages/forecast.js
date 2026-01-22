import { getForecast } from '../api/weather.js';

let weatherChart = null;

export function renderForecast(container) {
  const lastCity = localStorage.getItem('city') || 'Warsaw';

  container.innerHTML = `
    <div class="weather-container forecast-page-width">
      
      <div class="forecast-header">
        <h1>Prognoza 5-dniowa</h1>
        <img src="./icons/default.png" alt="Pusheen Forecast" class="forecast-mascot-side">
      </div>

      <div class="search-box">
        <input id="cityInputForecast" placeholder="Podaj miasto..." value="${lastCity}" />
        <button id="loadBtn">Szukaj</button>
      </div>
      
      <div id="forecastList" class="forecast-grid"></div>

      <div class="chart-container">
        <canvas id="forecastChart"></canvas>
      </div>
    </div>
  `;

  const loadForecast = async () => {
    const city = document.getElementById('cityInputForecast').value;
    localStorage.setItem('city', city); 

    try {
      const data = await getForecast(city);
      
      if (data.cod !== "200") {
        alert("Nie znaleziono miasta!");
        return;
      }

      drawChart(data.list);
      renderTiles(data.list);

    } catch (error) {
      console.error(error);
      alert("Wystąpił błąd podczas pobierania prognozy.");
    }
  };

  document.getElementById('loadBtn').addEventListener('click', loadForecast);
  document.getElementById('cityInputForecast').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') loadForecast();
  });

  loadForecast();
}

function drawChart(list) {
  const ctx = document.getElementById('forecastChart').getContext('2d');
  const limitedList = list.slice(0, 9);

  const labels = limitedList.map(item => {
    const date = new Date(item.dt * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  });

  const temps = limitedList.map(item => item.main.temp);

  if (weatherChart) {
    weatherChart.destroy();
  }

  weatherChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Temperatura (°C)',
        data: temps,
        borderColor: '#ffcce0',
        backgroundColor: 'rgba(255, 204, 224, 0.4)',
        borderWidth: 3,
        pointBackgroundColor: '#5a4a42',
        pointRadius: 5,
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: {
            display: true,
            text: 'Trend temperatury (najbliższe 24h)',
            color: '#5a4a42',
            font: { size: 16, family: 'Nunito' },
            padding: { bottom: 20 }
        }
      },
      scales: {
        y: { beginAtZero: false, grid: { color: '#f0f0f0' }, ticks: { color: '#5a4a42' } },
        x: { grid: { display: false }, ticks: { color: '#5a4a42' } }
      }
    }
  });
}

function renderTiles(list) {
  const grid = document.getElementById('forecastList');
  grid.innerHTML = '';

  for (let i = 0; i < list.length; i += 8) {
    const item = list[i];
    const date = new Date(item.dt * 1000);
    const dayName = date.toLocaleDateString('pl-PL', { weekday: 'short', day: 'numeric', month: 'numeric' });
    
    const card = document.createElement('div');
    card.className = 'forecast-card animate-pop';
    card.innerHTML = `
      <div class="forecast-date">${dayName}</div>
      <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png" style="width:50px">
      <div class="forecast-temp">${Math.round(item.main.temp)}°C</div>
      <div style="font-size:0.75rem; color: #777;">${item.weather[0].main}</div>
    `;
    grid.appendChild(card);
  }
}
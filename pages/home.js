import { getCurrentWeather } from '../api/weather.js';

function getPusheenImage(weatherMain, temperature) {
  const condition = weatherMain.toLowerCase();
  const temp = parseFloat(temperature);

  if (condition.includes('rain')) {
    return './icons/rainy.png';
  }

  if (condition.includes('drizzle')) {
    return './icons/rainy2.png';
  }

  if (condition.includes('thunderstorm')) {
    return './icons/rainy3.png';
  }
  
  if (condition.includes('snow')) {
    return './icons/cold.png';
  }

  if (temp <= 0) {
    return './icons/cold.png';
  }
  
  if (temp > 0 && temp <= 12) {
    return './icons/chilly.png';
  }
  
  if (temp >= 25) {
    return './icons/hot.png';
  }

  if (condition === 'clear') {
    return './icons/sunny.png';
  } 
  
  if (condition.includes('clouds') || condition.includes('wind') || condition.includes('mist')) {
    return './icons/windy.png';
  }

  return './icons/default.png';
}

export function renderHome(container) {
  const lastCity = localStorage.getItem('city') || 'Warsaw';

  container.innerHTML = `
    <div class="weather-container">
      <h1>Sprawdź pogodę</h1>
      <div class="search-box">
      <input id="cityInput" placeholder="Wpisz miasto..." value="${lastCity}" />
      <button id="checkBtn">Szukaj</button>
      </div>
      <div id="result">
        <p style="margin-top: 20px; color: #888;">Wpisz miasto i wciśnij Enter!</p>
      </div>
    </div>
  `;

  const handleSearch = async () => {
    const city = document.getElementById('cityInput').value;
    const resultDiv = document.getElementById('result');
    
    resultDiv.innerHTML = '<p style="margin-top:20px; color: var(--accent-blue);">Pusheen szuka...</p>';

    try {
      const data = await getCurrentWeather(city);

      if (data.cod !== 200) {
        throw new Error(data.message || 'Błąd pobierania danych');
      }

      localStorage.setItem('city', city);

      const weatherCondition = data.weather[0].main;
      const currentTemp = data.main.temp;
      
      const imageSrc = getPusheenImage(weatherCondition, currentTemp);

      resultDiv.innerHTML = `
        <div class="weather-card-content animate-pop">
          <h2 style="margin-top: 10px;">${data.name}, ${data.sys.country}</h2>
          
          <img src="${imageSrc}" alt="Pusheen Weather" class="pusheen-weather-img">
          
          <p class="temp-big">${Math.round(currentTemp)}°C</p>
          <p class="desc-text">${data.weather[0].description}</p>
          
          <div style="margin-top: 15px; font-size: 0.9em; color: #888;">
            Odczuwalna: ${Math.round(data.main.feels_like)}°C | Wilgotność: ${data.main.humidity}%
          </div>
        </div>
      `;
    } catch (error) {
      console.error(error);
      resultDiv.innerHTML = `
        <img src="./icons/sad.jpg" style="width:100px; margin-top:20px;">
        <p style="color: #d9534f; margin-top: 10px;">Nie znalazłem tego miasta :(</p>
      `;
    }
  };

  document.getElementById('checkBtn').addEventListener('click', handleSearch);

  document.getElementById('cityInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  });
}
const API_KEY = '996afdc243806a7cadb0c9481d9699a3';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

function getMockWeather(city) {
  console.log(`Używam danych MOCK dla miasta: ${city}`);
  return {
    cod: 200,
    main: { temp: 22.5 },
    weather: [{ description: 'słonecznie (dane testowe)' }]
  };
}

function getMockForecast(city) {
  console.log(`Używam danych MOCK prognozy dla miasta: ${city}`);
  const mockList = [];
  for (let i = 0; i < 5; i++) {
    mockList.push({
      dt_txt: `2024-01-0${i + 1} 12:00:00`,
      main: { temp: 15 + i }
    });
  }
  return { list: mockList };
}

export async function getCurrentWeather(city) {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`
    );
    
    if (!response.ok) {
        console.warn('API zwróciło błąd, przełączam na dane testowe (Mock).', response.status);
        return getMockWeather(city);
    }
    
    return response.json();
  } catch (error) {
    console.error('Błąd sieci:', error);
    return getMockWeather(city);
  }
}

export async function getForecast(city) {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`
    );
    
    if (!response.ok) {
        return getMockForecast(city);
    }

    return response.json();
  } catch (error) {
    return getMockForecast(city);
  }
}
const apiKey = '656b6e0a80fada9c42eec1a94539c615'; // 🔑 Replace with your OpenWeatherMap API key
const weatherInfo = document.getElementById('weatherInfo');

// Get weather by city input
function getWeatherByCity() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) {
    alert("Please enter a city name");
    return;
  }
  fetchWeatherData(`q=${city}`);
}

// Get weather by geolocation
function getWeatherByGeolocation() {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        fetchWeatherData(`lat=${lat}&lon=${lon}`);
      },
      error => {
        alert("Geolocation failed or permission denied. Please enter city manually.");
      }
    );
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

// Fetch weather data from OpenWeather API
function fetchWeatherData(query) {
  const url = `https://api.openweathermap.org/data/2.5/weather?${query}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      displayWeather(data);
    })
    .catch(error => {
      weatherInfo.innerHTML = `<p>Error: ${error.message}</p>`;
    });
}

// Display weather on page
function displayWeather(data) {
  const { name, main, weather, wind } = data;
  const icon = `http://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  weatherInfo.innerHTML = `
    <h2>${name}</h2>
    <img src="${icon}" alt="${weather[0].description}">
    <p><strong>${weather[0].main}</strong> - ${weather[0].description}</p>
    <p>🌡 Temp: ${main.temp}°C</p>
    <p>💧 Humidity: ${main.humidity}%</p>
    <p>💨 Wind: ${wind.speed} m/s</p>
  `;
}

// Auto-fetch weather on load
window.onload = () => {
  getWeatherByGeolocation();
};
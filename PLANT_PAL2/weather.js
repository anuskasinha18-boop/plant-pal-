

const API_KEY = "80b906b224266d4ee4ead6e8bfda7cf4"; 
const weatherStatus = document.getElementById("weatherStatus");
const waterAdvice = document.getElementById("waterAdvice");
const sunlightAdvice = document.getElementById("sunlightAdvice");
const tempAdvice = document.getElementById("tempAdvice");
const humidityAdvice = document.getElementById("humidityAdvice");


if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      getWeather(latitude, longitude);
    },
    (error) => {
      console.warn("⚠️ Location access denied. Using default location (Delhi).");
      getWeather(28.6139, 77.2090); 
    }
  );
} else {
  alert("❌ Geolocation not supported by your browser.");
}
async function getWeather(lat, lon) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();

    console.log("Weather Data:", data);

    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const weather = data.weather[0].main;
    const desc = data.weather[0].description;
    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    const location = data.name;

  
    weatherStatus.innerHTML = `
      <img class="weather-icon" src="${icon}" alt="${weather}">
      <h2>${location}</h2>
      <p class="temp">${temp.toFixed(1)}°C</p>
      <p class="desc">${desc}</p>
      <p>💧 Humidity: ${humidity}% | 🌬️ ${data.wind.speed} m/s</p>
    `;

  
    generateInsights(temp, humidity, weather);
  } catch (error) {
    console.error("Weather fetch failed:", error);
    weatherStatus.innerHTML = "<p>❌ Failed to load weather data.</p>";
  }
}


function generateInsights(temp, humidity, weather) {
  
  if (humidity > 70) {
    waterAdvice.textContent =
      "Humidity is high — water your plants less frequently to prevent overwatering.";
  } else if (humidity < 40) {
    waterAdvice.textContent =
      "Dry air detected — increase watering or mist your plants regularly.";
  } else {
    waterAdvice.textContent =
      "Humidity levels are moderate — maintain your regular watering schedule.";
  }

  
  if (weather.includes("Clear")) {
    sunlightAdvice.textContent =
      "Perfect sunny day! Ideal for sun-loving plants like succulents or herbs.";
  } else if (weather.includes("Cloud")) {
    sunlightAdvice.textContent =
      "Cloudy skies — moderate light plants will thrive today.";
  } else if (weather.includes("Rain")) {
    sunlightAdvice.textContent =
      "Rainy weather — avoid placing plants outdoors to prevent waterlogging.";
  } else {
    sunlightAdvice.textContent =
      "Mixed light conditions — ensure your plants get enough indirect sunlight.";
  }

  
  if (temp < 10) {
    tempAdvice.textContent =
      "Cold alert ❄️ — move sensitive plants indoors or cover them overnight.";
  } else if (temp > 35) {
    tempAdvice.textContent =
      "High heat warning 🔥 — provide shade and extra hydration for your plants.";
  } else {
    tempAdvice.textContent =
      "Temperature is comfortable — your plants are stress-free today!";
  }

  
  if (humidity < 30) {
    humidityAdvice.textContent =
      "Air is quite dry — mist your plants or place a humidity tray nearby.";
  } else if (humidity > 80) {
    humidityAdvice.textContent =
      "Very humid — ensure good ventilation to prevent fungal issues.";
  } else {
    humidityAdvice.textContent =
      "Humidity is ideal for most plants 🌿.";
  }
}

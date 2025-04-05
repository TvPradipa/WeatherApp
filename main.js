const lottieContainer = document.getElementById("lottie-container");
let lottieAnimation;

// Weather background elements
const weatherBackgrounds = {
  Clear: document.getElementById("clear-bg"),
  Clouds: document.getElementById("clouds-bg"),
  Rain: document.getElementById("rain-bg"),
  Snow: document.getElementById("snow-bg"),
  Thunderstorm: document.getElementById("thunderstorm-bg"),
};

function changeBackground(weatherCondition) {
  Object.values(weatherBackgrounds).forEach((bg) => {
    if (bg) bg.classList.remove("active");
  });

  let activeBg = null;
  if (weatherCondition.includes("Clear")) {
    activeBg = weatherBackgrounds.Clear;
  } else if (weatherCondition.includes("Cloud")) {
    activeBg = weatherBackgrounds.Clouds;
  } else if (weatherCondition.includes("Rain")) {
    activeBg = weatherBackgrounds.Rain;
  } else if (weatherCondition.includes("Snow")) {
    activeBg = weatherBackgrounds.Snow;
  } else if (weatherCondition.includes("Thunder")) {
    activeBg = weatherBackgrounds.Thunderstorm;
  }

  if (activeBg) activeBg.classList.add("active");
}

function loadWeatherAnimation(weather) {
  let animationUrl = "";
  if (weather.includes("Rain")) {
    animationUrl = "https://assets10.lottiefiles.com/packages/lf20_h9kds1pt.json";
  } else if (weather.includes("Clear")) {
    animationUrl = "https://assets10.lottiefiles.com/packages/lf20_0xb35dmv.json";
  } else if (weather.includes("Clouds")) {
    animationUrl = "https://assets10.lottiefiles.com/packages/lf20_jk6c1n2b.json";
  } else if (weather.includes("Snow")) {
    animationUrl = "https://assets10.lottiefiles.com/packages/lf20_tnj6o2cd.json";
  } else if (weather.includes("Thunderstorm")) {
    animationUrl = "https://assets10.lottiefiles.com/packages/lf20_6crs1h0v.json";
  }

  if (lottieAnimation) lottieAnimation.destroy();
  if (animationUrl) {
    lottieAnimation = lottie.loadAnimation({
      container: lottieContainer,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: animationUrl,
    });
  }
}

function createSnow() {
  const snowBg = document.getElementById("snow-bg");
  snowBg.innerHTML = "";
  snowBg.style.background = "linear-gradient(to bottom, rgba(30, 50, 70, 0.7), rgba(10, 20, 30, 0.9))";

  for (let i = 0; i < 100; i++) {
    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");
    snowflake.style.width = `${Math.random() * 5 + 2}px`;
    snowflake.style.height = snowflake.style.width;
    snowflake.style.left = `${Math.random() * window.innerWidth}px`;
    snowflake.style.animationDuration = `${Math.random() * 5 + 5}s`;
    snowflake.style.animationDelay = `${Math.random() * 5}s`;
    snowflake.style.opacity = Math.random() * 0.7 + 0.3;
    snowflake.style.filter = "blur(0.5px)";
    snowBg.appendChild(snowflake);
  }
}

function createRain() {
  const rainBg = document.getElementById("rain-bg");
  rainBg.innerHTML = "";
  for (let i = 0; i < 50; i++) {
    const raindrop = document.createElement("div");
    raindrop.classList.add("raindrop");
    raindrop.style.left = `${Math.random() * window.innerWidth}px`;
    raindrop.style.animationDuration = `${Math.random() * 0.5 + 0.5}s`;
    raindrop.style.animationDelay = `${Math.random() * 2}s`;
    rainBg.appendChild(raindrop);
  }
}

function createThunderstorm() {
  const stormBg = document.getElementById("thunderstorm-bg");
  stormBg.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const lightning = document.createElement("div");
    lightning.classList.add("lightning");
    lightning.style.left = `${Math.random() * window.innerWidth}px`;
    lightning.style.animationDelay = `${Math.random() * 10}s`;
    stormBg.appendChild(lightning);
  }
  createRain();
}

function clearAnimations() {
  document.querySelectorAll(".weather-bg").forEach((bg) => {
    bg.innerHTML = "";
  });
}

const apiKey = "afcb067f0896e44456fa97203ebf0bba";

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("weather-form");
  const locationInput = document.getElementById("location");
  
  // Create dropdown container with correct positioning
  const suggestionsDropdown = document.createElement("div");
  suggestionsDropdown.id = "suggestions-dropdown";
  suggestionsDropdown.className = "suggestions-dropdown";
  
  // Position the dropdown properly relative to the input container
  suggestionsDropdown.style.position = "absolute";
  suggestionsDropdown.style.width = "100%";
  suggestionsDropdown.style.display = "none";
  suggestionsDropdown.style.zIndex = "1000";
  
  // Make sure the input container has relative positioning for proper dropdown alignment
  const inputContainer = document.createElement("div");
  inputContainer.className = "input-container";
  inputContainer.style.position = "relative";
  
  // Replace the input with our container
  locationInput.parentNode.insertBefore(inputContainer, locationInput);
  inputContainer.appendChild(locationInput);
  inputContainer.appendChild(suggestionsDropdown);

  // Left container elements
  const leftTemp = document.getElementById("left-temperature");
  const leftLocation = document.getElementById("left-location");
  const leftTime = document.getElementById("left-time");
  const leftWeather = document.getElementById("left-weather");

  // Right container elements
  const feelsLike = document.getElementById("feels-like");
  const humidity = document.getElementById("humidity");
  const wind = document.getElementById("wind");
  const pressure = document.getElementById("pressure");
  const visibility = document.getElementById("visibility");
  const clouds = document.getElementById("clouds");

  // Chart elements
  const ctx = document.getElementById("temperature-chart").getContext("2d");
  let temperatureChart;

  // Weather icons mapping
  const iconMap = {
    "01d": "fas fa-sun",
    "01n": "fas fa-moon",
    "02d": "fas fa-cloud-sun",
    "02n": "fas fa-cloud-moon",
    "03d": "fas fa-cloud",
    "03n": "fas fa-cloud",
    "04d": "fas fa-cloud",
    "04n": "fas fa-cloud",
    "09d": "fas fa-cloud-rain",
    "09n": "fas fa-cloud-rain",
    "10d": "fas fa-cloud-sun-rain",
    "10n": "fas fa-cloud-moon-rain",
    "11d": "fas fa-bolt",
    "11n": "fas fa-bolt",
    "13d": "fas fa-snowflake",
    "13n": "fas fa-snowflake",
    "50d": "fas fa-smog",
    "50n": "fas fa-smog",
  };

  // Store selected location data for accurate API calls
  let selectedLocation = {
    name: "",
    state: "",
    country: "",
    lat: null,
    lon: null,
    display: "" // Tambahkan properti display untuk menyimpan teks tampilan lengkap
  };

  // Close dropdown when clicking outside
  document.addEventListener("click", function (e) {
    if (!inputContainer.contains(e.target)) {
      suggestionsDropdown.style.display = "none";
    }
  });

  // Autocomplete functionality with properly positioned dropdown
  let debounceTimer;
  locationInput.addEventListener("input", async function (e) {
    clearTimeout(debounceTimer);
    const query = e.target.value.trim();
    
    // Clear the selected location data when user starts typing again
    selectedLocation = {
      name: "",
      state: "",
      country: "",
      lat: null,
      lon: null,
      display: ""
    };

    if (query.length > 2) {
      debounceTimer = setTimeout(async () => {
        try {
          const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`
          );
          
          if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
          }
          
          const locations = await response.json();

          // Clear previous suggestions
          suggestionsDropdown.innerHTML = "";
          
          if (locations.length === 0) {
            suggestionsDropdown.style.display = "none";
            return;
          }

          // Add new suggestions
          locations.forEach((loc) => {
            const suggestionItem = document.createElement("div");
            suggestionItem.className = "suggestion-item";
            
            // Create a more detailed display text to differentiate between locations with same name
            let displayText = loc.name;
            if (loc.state) displayText += `, ${loc.state}`;
            if (loc.country) displayText += `, ${loc.country}`;
            
            // Add icon
            const icon = document.createElement("i");
            icon.className = "fas fa-map-marker-alt";
            suggestionItem.appendChild(icon);
            
            // Add text
            const text = document.createElement("span");
            text.textContent = displayText;
            suggestionItem.appendChild(text);
            
            // Set click event with location data stored for accurate API calls
            suggestionItem.addEventListener("click", () => {
              locationInput.value = displayText;
              suggestionsDropdown.style.display = "none";
              
              // Store the full location data for accurate API calls
              selectedLocation = {
                name: loc.name,
                state: loc.state || "",
                country: loc.country || "",
                lat: loc.lat,
                lon: loc.lon,
                display: displayText // Simpan teks tampilan lengkap
              };
              
              // Use coordinates for more accurate weather data
              fetchWeatherByLocation(loc.lat, loc.lon);
            });
            
            suggestionsDropdown.appendChild(suggestionItem);
          });
          
          // Show dropdown
          suggestionsDropdown.style.display = "block";
          
        } catch (error) {
          console.error("Error fetching locations:", error);
          suggestionsDropdown.style.display = "none";
        }
      }, 300);
    } else {
      suggestionsDropdown.style.display = "none";
    }
  });

  // Improved keyboard navigation
  locationInput.addEventListener("keydown", function (e) {
    const items = suggestionsDropdown.querySelectorAll(".suggestion-item");
    if (items.length === 0 || suggestionsDropdown.style.display === "none") return;
    
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      
      let currentIndex = -1;
      items.forEach((item, index) => {
        if (item.classList.contains("highlighted")) {
          currentIndex = index;
          item.classList.remove("highlighted");
        }
      });
      
      if (e.key === "ArrowDown") {
        currentIndex = (currentIndex + 1) % items.length;
      } else {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
      }
      
      items[currentIndex].classList.add("highlighted");
      items[currentIndex].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      const highlighted = suggestionsDropdown.querySelector(".highlighted");
      if (highlighted) {
        e.preventDefault();
        highlighted.click();
      }
    } else if (e.key === "Escape") {
      suggestionsDropdown.style.display = "none";
    }
  });

  // Handle form submission with improved location handling
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    
    // If user has selected a location from dropdown, use those coordinates
    if (selectedLocation.lat && selectedLocation.lon) {
      fetchWeatherByLocation(selectedLocation.lat, selectedLocation.lon);
    } else {
      // Otherwise try to search by the text input
      const location = locationInput.value.trim();
      if (location) {
        fetchWeather(location);
      } else {
        alert("Please enter a location");
      }
    }
    
    suggestionsDropdown.style.display = "none";
  });
  
  async function fetchWeather(location) {
    try {
      // First get location coordinates for more accurate results
      const geoResponse = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${apiKey}`
      );
      
      if (!geoResponse.ok) throw new Error("Location not found");
      
      const geoData = await geoResponse.json();
      
      if (geoData.length === 0) throw new Error("Location not found");
      
      // Then fetch weather using coordinates for accuracy
      const loc = geoData[0];
      
      // Update selectedLocation
      let displayText = loc.name;
      if (loc.state) displayText += `, ${loc.state}`;
      if (loc.country) displayText += `, ${loc.country}`;
      
      selectedLocation = {
        name: loc.name,
        state: loc.state || "",
        country: loc.country || "",
        lat: loc.lat,
        lon: loc.lon,
        display: displayText
      };
      
      fetchWeatherByLocation(loc.lat, loc.lon);
      
    } catch (error) {
      alert(error.message);
      console.error("Error:", error);
    }
  }

  async function fetchWeatherByLocation(lat, lon) {
    try {
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );

      if (!weatherResponse.ok) throw new Error("Weather data not found");

      const data = await weatherResponse.json();
      
      // Gunakan display text dari selectedLocation jika tersedia
      let locationDisplay;
      if (selectedLocation.display && selectedLocation.lat === lat && selectedLocation.lon === lon) {
        locationDisplay = selectedLocation.display;
      } else {
        // Fallback jika tidak ada selectedLocation yang cocok
        locationDisplay = data.name;
        if (data.sys?.country) locationDisplay += `, ${data.sys.country}`;
      }
      
      displayWeather(data, locationDisplay);

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );
      
      if (!forecastResponse.ok) throw new Error("Forecast data not found");
      
      const forecastData = await forecastResponse.json();
      updateChart(forecastData);
    } catch (error) {
      alert(error.message);
      console.error("Error:", error);
    }
  }

  function displayWeather(data, fullLocation) {
    const weather = data.weather[0];
    const iconCode = weather.icon;

    leftTemp.textContent = `${Math.round(data.main.temp)}°C`;
    leftLocation.textContent = fullLocation;
    leftWeather.innerHTML = `<i class="${
      iconMap[iconCode] || "fas fa-question"
    }"></i> ${weather.description}`;

    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    wind.textContent = `${data.wind.speed} m/s`;
    pressure.textContent = `${data.main.pressure} hPa`;
    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    clouds.textContent = `${data.clouds.all}%`;

    changeBackground(weather.main);
    loadWeatherAnimation(weather.main);

    // Special weather effects
    if (weather.main.includes("Snow")) {
      createSnow();
      document.body.classList.add("snow-mode");
    } else {
      document.body.classList.remove("snow-mode");
    }

    if (weather.main.includes("Rain")) {
      createRain();
    }

    if (weather.main.includes("Thunderstorm")) {
      createThunderstorm();
    }
  }

  function updateChart(forecastData) {
    const labels = [];
    const temps = [];

    for (let i = 0; i < 6; i++) {
      if (forecastData.list[i]) {
        const time = new Date(forecastData.list[i].dt * 1000);
        labels.push(time.getHours() + ":00");
        temps.push(forecastData.list[i].main.temp);
      }
    }

    if (temperatureChart) temperatureChart.destroy();

    temperatureChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Temperature (°C)",
            data: temps,
            backgroundColor: "rgba(114, 237, 242, 0.2)",
            borderColor: "rgba(114, 237, 242, 1)",
            borderWidth: 2,
            tension: 0.4,
            pointBackgroundColor: "#fff",
            pointRadius: 4,
            pointHoverRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            titleFont: { size: 14 },
            bodyFont: { size: 12 },
            padding: 12,
            displayColors: false,
            callbacks: { label: (context) => `${context.parsed.y}°C` },
          },
        },
        scales: {
          x: {
            grid: { display: false, drawBorder: false },
            ticks: { color: "rgba(255, 255, 255, 0.7)" },
          },
          y: {
            grid: { color: "rgba(255, 255, 255, 0.1)", drawBorder: false },
            ticks: {
              color: "rgba(255, 255, 255, 0.7)",
              callback: (value) => value + "°",
            },
          },
        },
      },
    });
  }

  function getLocationWeather() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByLocation(latitude, longitude);
        },
        (error) => {
          console.error("Geolocation error:", error);
          fetchWeather("Jakarta");
        }
      );
    } else {
      fetchWeather("Jakarta");
    }
  }

  function updateTime() {
    const now = new Date();
    leftTime.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  setInterval(updateTime, 1000);
  updateTime();

  getLocationWeather();
});
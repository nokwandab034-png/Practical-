// API Configuration
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // Get free key from https://openweathermap.org/api
const BASE_URL = 'https://api.openweathermap.org';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const refreshBtn = document.getElementById('refreshBtn');
const darkModeBtn = document.getElementById('darkModeBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMsg = document.getElementById('errorMsg');
const mainContent = document.getElementById('mainContent');

// State
let currentCity = 'London';
let recentSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];
let darkMode = localStorage.getItem('darkMode') === 'true';

// Initialize
initialize();

function initialize() {
    // Set dark mode
    if (darkMode) {
        document.body.classList.add('dark-mode');
        darkModeBtn.textContent = '☀️';
    }

    // Event listeners
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    locationBtn.addEventListener('click', handleGeolocation);
    refreshBtn.addEventListener('click', () => fetchWeather(currentCity));
    darkModeBtn.addEventListener('click', toggleDarkMode);

    // Load initial weather
    fetchWeather(currentCity);
}

// Search Handler
function handleSearch() {
    const query = searchInput.value.trim();
    if (query) {
        addToRecentSearches(query);
        fetchWeather(query);
        searchInput.value = '';
    }
}

// Geolocation Handler
function handleGeolocation() {
    if (navigator.geolocation) {
        showLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchWeatherByCoords(latitude, longitude);
            },
            (error) => {
                showError('Unable to access your location. Please enable location services.');
                showLoading(false);
            }
        );
    } else {
        showError('Geolocation is not supported by your browser.');
    }
}

// Fetch Weather by City
async function fetchWeather(city) {
    try {
        showLoading(true);
        showError('');

        if (!API_KEY || API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
            showError('⚠️ API Key not configured. Get a free key from https://openweathermap.org/api');
            showLoading(false);
            return;
        }

        currentCity = city;

        // Fetch current weather
        const weatherUrl = `${BASE_URL}/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            if (weatherResponse.status === 404) {
                throw new Error('City not found. Please try another search.');
            } else if (weatherResponse.status === 401) {
                throw new Error('Invalid API key. Please check your configuration.');
            }
            throw new Error('Unable to fetch weather data.');
        }

        const weatherData = await weatherResponse.json();

        // Fetch forecast
        const forecastUrl = `${BASE_URL}/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;
        const forecastResponse = await fetch(forecastUrl);
        const forecastData = await forecastResponse.json();

        updateUI(weatherData, forecastData);
    } catch (error) {
        showError(error.message);
        console.error('Weather API Error:', error);
    } finally {
        showLoading(false);
    }
}

// Fetch Weather by Coordinates
async function fetchWeatherByCoords(lat, lon) {
    try {
        if (!API_KEY || API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
            showError('⚠️ API Key not configured.');
            showLoading(false);
            return;
        }

        const weatherUrl = `${BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const forecastUrl = `${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
        const forecastResponse = await fetch(forecastUrl);
        const forecastData = await forecastResponse.json();

        updateUI(weatherData, forecastData);
        currentCity = weatherData.name;
        addToRecentSearches(weatherData.name);
    } catch (error) {
        showError('Unable to fetch weather for your location.');
    } finally {
        showLoading(false);
    }
}

// Update UI with Weather Data
function updateUI(weatherData, forecastData) {
    const current = weatherData.main;
    const weather = weatherData.weather[0];
    const wind = weatherData.wind;

    // Update current weather
    document.getElementById('cityName').textContent = `${weatherData.name}, ${weatherData.sys.country}`;
    document.getElementById('weatherDescription').textContent = weather.main + ' - ' + weather.description.charAt(0).toUpperCase() + weather.description.slice(1);
    document.getElementById('lastUpdated').textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
    
    document.getElementById('currentTemp').textContent = Math.round(current.temp);
    document.getElementById('maxTemp').textContent = Math.round(current.temp_max);
    document.getElementById('minTemp').textContent = Math.round(current.temp_min);
    document.getElementById('feelsLike').textContent = Math.round(current.feels_like) + '°C';
    document.getElementById('humidity').textContent = current.humidity + '%';
    document.getElementById('windSpeed').textContent = wind.speed.toFixed(1) + ' m/s';
    document.getElementById('pressure').textContent = current.pressure + ' hPa';
    document.getElementById('visibility').textContent = (weatherData.visibility / 1000).toFixed(1) + ' km';
    document.getElementById('uvIndex').textContent = 'N/A'; // Requires separate API call

    // Update weather icon
    const iconCode = weather.icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    document.getElementById('weatherIcon').src = iconUrl;

    // Update forecast
    updateForecast(forecastData);
    updateHourlyForecast(forecastData);
    updateRecentSearchesList();
}

// Update 5-Day Forecast
function updateForecast(forecastData) {
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';

    const dailyForecasts = {};

    forecastData.list.forEach(forecast => {
        const date = new Date(forecast.dt * 1000).toLocaleDateString();
        if (!dailyForecasts[date]) {
            dailyForecasts[date] = forecast;
        }
    });

    Object.values(dailyForecasts).slice(0, 5).forEach(forecast => {
        const date = new Date(forecast.dt * 1000);
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-date">${date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
            <div class="forecast-icon">
                <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png" alt="weather icon">
            </div>
            <div class="forecast-temp">${Math.round(forecast.main.temp)}°C</div>
            <div class="forecast-condition">${forecast.weather[0].main}</div>
        `;
        forecastContainer.appendChild(card);
    });
}

// Update Hourly Forecast
function updateHourlyForecast(forecastData) {
    const hourlyContainer = document.getElementById('hourlyContainer');
    hourlyContainer.innerHTML = '';

    forecastData.list.slice(0, 8).forEach(forecast => {
        const time = new Date(forecast.dt * 1000);
        const card = document.createElement('div');
        card.className = 'hourly-card';
        card.innerHTML = `
            <div class="hourly-time">${time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
            <div class="hourly-icon">
                <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png" alt="weather icon">
            </div>
            <div class="hourly-temp">${Math.round(forecast.main.temp)}°C</div>
        `;
        hourlyContainer.appendChild(card);
    });
}

// Recent Searches Management
function addToRecentSearches(city) {
    recentSearches = recentSearches.filter(s => s.toLowerCase() !== city.toLowerCase());
    recentSearches.unshift(city);
    recentSearches = recentSearches.slice(0, 8);
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
}

function updateRecentSearchesList() {
    const container = document.getElementById('recentSearchesContainer');
    container.innerHTML = '';

    if (recentSearches.length === 0) {
        container.innerHTML = '<p style="color: #999;">No recent searches</p>';
        return;
    }

    recentSearches.forEach(city => {
        const btn = document.createElement('div');
        btn.className = 'recent-city';
        btn.textContent = city;
        btn.addEventListener('click', () => {
            fetchWeather(city);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        container.appendChild(btn);
    });
}

// UI Helpers
function showLoading(show) {
    loadingSpinner.classList.toggle('hidden', !show);
    mainContent.style.opacity = show ? '0.5' : '1';
    mainContent.style.pointerEvents = show ? 'none' : 'auto';
}

function showError(message) {
    errorMsg.classList.toggle('hidden', !message);
    if (message) {
        errorMsg.textContent = message;
    }
}

function toggleDarkMode() {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode');
    darkModeBtn.textContent = darkMode ? '☀️' : '🌙';
    localStorage.setItem('darkMode', darkMode);
}

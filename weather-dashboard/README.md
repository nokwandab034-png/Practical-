# Weather Dashboard

A comprehensive weather application that fetches real-time weather data from OpenWeatherMap API. Features current weather, 5-day forecast, hourly predictions, and recent search history.

## Features

🌤️ **Core Features:**
- **Current Weather**: Real-time temperature, humidity, wind speed, pressure, and visibility
- **5-Day Forecast**: Daily weather predictions with temperature and conditions
- **Hourly Forecast**: Next 24 hours of hourly weather predictions
- **Search Functionality**: Search any city worldwide
- **Geolocation**: Get weather for your current location
- **Recent Searches**: Quick access to previously searched cities
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works seamlessly on mobile and desktop
- **Error Handling**: Graceful error messages and loading states

## Setup Instructions

### 1. Get API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate a free API key (5-day forecast is included in free tier)

### 2. Configure API Key

Open `weather-script.js` and replace the API key:

```javascript
const API_KEY = 'YOUR_API_KEY_HERE';
```

### 3. Run the Application

1. Open `index.html` in a web browser
2. Search for a city or use "Current Location" button

## API Endpoints Used

- **Current Weather**: `/data/2.5/weather`
- **5-Day Forecast**: `/data/2.5/forecast`
- **Weather Icons**: OpenWeatherMap icon CDN

## Weather Data Displayed

### Current Weather Card
- City name and country
- Current temperature
- Weather description
- Feels like temperature
- High/Low temperatures
- Humidity percentage
- Wind speed
- Atmospheric pressure
- Visibility distance

### Forecast Cards
- 5-day daily forecasts
- Weather condition with icon
- Daily temperature
- Weather description

### Hourly Cards
- Next 24 hours of hourly data
- Hourly temperature
- Weather condition
- Weather icons

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables, Grid, Flexbox
- **Vanilla JavaScript**: Fetch API, DOM manipulation
- **OpenWeatherMap API**: Weather data source
- **LocalStorage**: Recent searches and dark mode preference

## Keyboard Shortcuts

- **Enter**: Search for city (when search input is focused)
- **Click Recent City**: Quick access to previous searches

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Error Handling

- Invalid city searches
- API key configuration errors
- Network connectivity issues
- Geolocation permission denial

## Performance Optimizations

- Debounced search
- Lazy loading of weather icons
- LocalStorage caching for recent searches
- Efficient DOM updates

## Future Enhancements

- Weather alerts and warnings
- Air quality index (AQI)
- Pollen forecasts
- Weather radar integration
- Multiple city comparison
- Weather charts and graphs
- Push notifications

## File Structure

```
weather-dashboard/
├── index.html              # Main HTML file
├── weather-styles.css      # Complete styling and theme
├── weather-script.js       # Weather API logic and DOM updates
└── README.md              # This file
```

## Notes

- Free tier provides 5-day forecast data with 3-hour intervals
- API calls are limited to 60 per minute on free tier
- UV Index requires a separate API call (premium feature)
- Weather icons are served from OpenWeatherMap CDN

## Support

For API documentation, visit: [OpenWeatherMap Docs](https://openweathermap.org/api)

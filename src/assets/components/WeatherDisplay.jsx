import React from 'react';

const WeatherDisplay = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="weather-container">
        <div className="loading">Loading weather data...</div>
      </div>
    );
  }

  if (!data) return null;

  const getWeatherIcon = (weatherCode) => {
    const icons = {
      '01': '☀️', // clear sky
      '02': '⛅', // few clouds
      '03': '☁️', // scattered clouds
      '04': '☁️', // broken clouds
      '09': '🌧️', // shower rain
      '10': '🌦️', // rain
      '11': '⛈️', // thunderstorm
      '13': '🌨️', // snow
      '50': '🌫️', // mist
    };
    return icons[weatherCode.substring(0, 2)] || '🌤️';
  };

  const getWeatherColor = (weatherCode) => {
    const colors = {
      '01': '#FFD700', // sunny
      '02': '#87CEEB', // partly cloudy
      '03': '#B0C4DE', // cloudy
      '04': '#A9A9A9', // overcast
      '09': '#4682B4', // rain
      '10': '#6495ED', // light rain
      '11': '#483D8B', // storm
      '13': '#F0F8FF', // snow
      '50': '#D3D3D3', // mist
    };
    return colors[weatherCode.substring(0, 2)] || '#87CEEB';
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getWindDirection = (degrees) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  };

  return (
    <div className="weather-container">
      <div className="weather-card" style={{ borderTop: `4px solid ${getWeatherColor(data.weather[0].icon)}` }}>
        <div className="weather-header">
          <div className="location-info">
            <h2 className="city-name">{data.name}, {data.sys.country}</h2>
            <p className="location-time">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <div className="weather-icon" style={{ color: getWeatherColor(data.weather[0].icon) }}>
            {getWeatherIcon(data.weather[0].icon)}
          </div>
        </div>
        
        <div className="weather-main">
          <div className="temperature">
            <span className="temp-value">{Math.round(data.main.temp)}°C</span>
            <span className="temp-feels-like">Feels like {Math.round(data.main.feels_like)}°C</span>
            <div className="temp-range">
              <span className="temp-min">Min: {Math.round(data.main.temp_min)}°C</span>
              <span className="temp-max">Max: {Math.round(data.main.temp_max)}°C</span>
            </div>
          </div>
          
          <div className="weather-description">
            {data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1)}
          </div>
        </div>

        <div className="weather-details">
          <div className="detail-item">
            <span className="detail-icon">💨</span>
            <span className="detail-label">Wind:</span>
            <span className="detail-value">
              {data.wind.speed} m/s {data.wind.deg ? `(${getWindDirection(data.wind.deg)})` : ''}
            </span>
          </div>
          
          <div className="detail-item">
            <span className="detail-icon">💧</span>
            <span className="detail-label">Humidity:</span>
            <span className="detail-value">{data.main.humidity}%</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-icon">📊</span>
            <span className="detail-label">Pressure:</span>
            <span className="detail-value">{data.main.pressure} hPa</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-icon">👁️</span>
            <span className="detail-label">Visibility:</span>
            <span className="detail-value">{(data.visibility / 1000).toFixed(1)} km</span>
          </div>
        </div>

        <div className="weather-footer">
          <div className="sun-info">
            <div className="sun-item">
              <span>🌅 Sunrise: {formatTime(data.sys.sunrise)}</span>
            </div>
            <div className="sun-item">
              <span>🌇 Sunset: {formatTime(data.sys.sunset)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;

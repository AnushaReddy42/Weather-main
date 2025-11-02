import React, { useState } from 'react';
import axios from 'axios';
import SearchBox from './assets/components/SearchBox';
import WeatherDisplay from './assets/components/WeatherDisplay';
import Footer from './assets/components/Footer';
import './App.css';

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      if (!apiKey) {
        throw new Error('API key not found. Please check your environment variables.');
      }
      
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      setWeatherData(response.data);
    } catch (error) {
      console.error('Weather API Error:', error);
      if (error.response?.status === 404) {
        setError('City not found. Please check the spelling and try again.');
      } else if (error.message.includes('API key')) {
        setError('API key not configured. Please add VITE_WEATHER_API_KEY to your .env file.');
      } else {
        setError('Failed to fetch weather data. Please try again later.');
      }
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">🌤️ Weather Report</h1>
        <SearchBox onSearch={getWeather} loading={loading} />
        {error && <div className="error">{error}</div>}
        <WeatherDisplay data={weatherData} loading={loading} />
      </div>
      <Footer />
    </div>
  );
};

export default App;

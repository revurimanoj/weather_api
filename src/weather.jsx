import React, { useState } from 'react';
import axios from 'axios';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const apiKey = '672db937113f3d06caa57af324e932c4';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError('Please enter a city name.');
      setWeather(null);
      return;
    }

    if (!apiKey) {
      setError('Missing API key. Add VITE_OPENWEATHER_API_KEY to your .env.local file.');
      setWeather(null);
      return;
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {
      const response = await axios.get(apiUrl);
      setWeather(response.data);
      setError(null);
    } catch (requestError) {
      const apiMessage = requestError?.response?.data?.message;
      setError(apiMessage || 'Could not fetch weather data. Please try again.');
      setWeather(null);
    }
  };

  return (
    <div className="weather-app">
      <h1>Weather App</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button type="submit">Get Weather</button>
      </form>
      {error ? (
        <p className="error-message">{error}</p>
      ) : weather ? (
        <div className="weather-data">
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main?.temp}°C</p>
          <p>Humidity: {weather.main?.humidity}%</p>
          <p>Weather: {weather.weather?.[0]?.description}</p>
        </div>
      ) : null}
    </div>
  );
}
export default Weather;
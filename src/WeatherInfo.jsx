import React from "react";
import "./styles/weatherInfo.css";

export default function WeatherInfo({ weatherData }) {
  return (
    <div className="info-grid">
      <div className="info-card">
        Feels Like: {weatherData.main.feels_like}°C
      </div>
      <div className="info-card">
        Humidity: {weatherData.main.humidity}%
      </div>
      <div className="info-card">
        Pressure: {weatherData.main.pressure} hPa
      </div>
      <div className="info-card">
        Wind: {weatherData.wind.speed} m/s <br />
        Gust: {weatherData.wind.gust || "N/A"} m/s
      </div>
      <div className="info-card">
        Sunrise:{" "}
        {new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString()} ↑
        <br />
        Sunset:{" "}
        {new Date(weatherData.sys.sunset * 1000).toLocaleTimeString()} ↓
      </div>
    </div>
  );
}
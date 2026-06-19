import React from "react";
import WeatherInfo from "./WeatherInfo";
import "./styles/weatherDisplay.css";

export default function WeatherDisplay({ weatherData }) {
  return (
    <div className="scroll-container">
      <div className="city-name">
        <h2>{weatherData.name}</h2>
        <p>{weatherData.weather[0].description}</p>
      </div>

      <div className="main-temp-box">
        <img
          src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
          alt="icon"
        />
        <span className="big-temp">
          {Math.round(weatherData.main.temp)}°
        </span>
      </div>

      <div className="min-max-temp">
        H: {Math.round(weatherData.main.temp_max)}° L:{" "}
        {Math.round(weatherData.main.temp_min)}°
      </div>

      <WeatherInfo weatherData={weatherData} />
    </div>
  );
}

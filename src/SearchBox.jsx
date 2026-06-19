import React, { useState, useEffect } from "react";

import ThemeToggle from "./ThemeToggle";
import SearchForm from "./SearchForm";
import Placeholder from "./Placeholder.jsx";
import "./styles/searchBox.css";
import "./styles/app.css";
import WeatherDisplay from "./WeatherDisplay";

export default function SearchBox() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [background, setBackground] = useState("default");

 
  const [history, setHistory] = useState(() => {
  const saved = localStorage.getItem("weatherHistory");
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
});

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeatherInfo = async (queryCity) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${queryCity}&appid=${API_KEY}&units=metric`
      );
      const jsonResponse = await response.json();

      if (jsonResponse?.weather) {
        setWeatherData(jsonResponse);
        updateBackground(jsonResponse.weather[0].main);

        const newEntry = {
          name: jsonResponse.name,
          temp: jsonResponse.main.temp,
          icon: jsonResponse.weather[0].icon,
        };

        let updated = [
          newEntry,
          ...history.filter((item) => item.name !== newEntry.name),
        ];

        updated = updated.slice(0, 5);

        setHistory(updated);
        localStorage.setItem("weatherHistory", JSON.stringify(updated));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateBackground = (main) => {
    const weather = main.toLowerCase();

    if (weather.includes("clear")) setBackground("clear");
    else if (weather.includes("cloud")) setBackground("cloudy");
    else if (weather.includes("rain")) setBackground("rainy");
    else if (weather.includes("thunderstorm")) setBackground("stormy");
    else setBackground("default");
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (weatherData?.name) getWeatherInfo(weatherData.name);
    }, 300000);
    return () => clearInterval(interval);
  }, [weatherData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    getWeatherInfo(city);
    setCity("");
  };

  const handleHistoryClick = (item) => {
  getWeatherInfo(item.name);
};

  return (
    <div className={`weather-app ${darkMode ? "dark" : background}`}>
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

      <SearchForm
        city={city}
        setCity={setCity}
        handleSubmit={handleSubmit}
      />

        {!weatherData ? (
          <Placeholder />
        ) : (
          <WeatherDisplay weatherData={weatherData} />
        )}

      {}
      <div className="history-container">
        {history.map((item, index) => (
          <div
          key={index}
          className="history-card"
          onClick={() => handleHistoryClick(item)}
          >
            <img
              src={`https://openweathermap.org/img/wn/${item.icon}.png`}
              alt=""
              />
            <p>{item.name}</p>
            <span>{Math.round(item.temp)}°C</span>
          </div>
        ))}
      </div>
    </div>
  );
}
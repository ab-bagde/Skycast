import React from "react";
import "./styles/effects.css";

export default function WeatherEffects({ type }) {
  return (
    <>
      {type === "rainy" && <div className="rain"></div>}
      {type === "cloudy" && <div className="clouds"></div>}
      {type === "clear" && <div className="sun"></div>}
    </>
  );
}
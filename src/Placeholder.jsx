import React from "react";
import { ReactTyped } from "react-typed";
import "./styles/placeholder.css";

export default function Placeholder() {
  return (
    <div className="placeholder-container">
      <h2>
        🌤️{" "}
        <ReactTyped
          strings={[
            "Welcome to SkyCast",
            "Check Weather Instantly",
            "Your Smart Weather App",
          ]}
          typeSpeed={50}
          backSpeed={30}
          loop
        />
      </h2>

      <p>
        Start by searching your city above to get the latest weather updates
      </p>
    </div>
  );
}
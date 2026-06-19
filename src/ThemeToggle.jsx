import React from "react";
import "./styles/toggle.css";
import Switch from "@mui/material/Switch";

export default function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <div className="toggle-container">
      <span>Dark Mode</span>
      <Switch
        checked={darkMode}
        onChange={() => setDarkMode(!darkMode)}
        color="secondary"
      />
    </div>
  );
}
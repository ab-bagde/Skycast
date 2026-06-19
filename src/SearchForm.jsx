import React from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./styles/app.css";

export default function SearchForm({ city, setCity, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit} className="search-bar-container">
      <TextField
        label="City"
        variant="outlined"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        required
        fullWidth
      />
      <Button className="search-btn" variant="contained" type="submit">
        Search
      </Button>
    </form>
  );
}
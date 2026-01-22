import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [temp, setTemp] = useState(null);
  const [population, setPopulation] = useState(null);
  const [error, setError] = useState("");

  const countries = [
    "India",
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Germany",
    "France",
    "Japan",
  ];

  const getTemperature = () => {
    if (city.trim() === "" || country === "") {
      setError("Please select a country and enter a city");
      return;
    }

    setError("");
    setTemp(null);
    setPopulation(null);

    axios
      .get("https://geocoding-api.open-meteo.com/v1/search", {
        params: {
          name: city,
          count: 1,
        },
      })
      .then((res) => {
        if (!res.data.results) {
          throw new Error("City not found");
        }

        const { latitude, longitude } = res.data.results[0];

        // MOCK gender population
        setPopulation({
          male: Math.floor(Math.random() * 500000),
          female: Math.floor(Math.random() * 500000),
        });

        return axios.get("https://api.open-meteo.com/v1/forecast", {
          params: {
            latitude,
            longitude,
            current_weather: true,
          },
        });
      })
      .then((res) => {
        setTemp(res.data.current_weather.temperature);
      })
      .catch(() => {
        setError("City not found or API error");
      });
  };

  return (
    <div>
      <div className="head">
        <Link to="/">Main Page</Link>
        <Link to="/temperature">Weather Page</Link>
      </div>

      <br />

      {/* Country Dropdown */}
      <select value={country} onChange={(e) => setCountry(e.target.value)}>
        <option value="">Select Country</option>
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <br />

      {/* City Input */}
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getTemperature}>Get Details</button>

      {/* Country Box */}
      {country && <div className="country-box">Country: {country}</div>}

      <br />

      {temp !== null && (
        <h1>
          Temperature in {city}: {temp} °C
        </h1>
      )}

      {population && (
        <div>
          <h2>Population (Estimated)</h2>
          <p>Male: {population.male}</p>
          <p>Female: {population.female}</p>
        </div>
      )}

      {error && <h3>{error}</h3>}
    </div>
  );
};

export default Temperature;

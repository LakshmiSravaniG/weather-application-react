import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import getWeather from "./weatherService";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Theme State
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // Apply Theme
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const fetchWeather = async (city) => {
    try {
      setLoading(true);
      setError("");

      const data = await getWeather(city);
      setWeather(data);
    } catch (error) {
      setWeather(null);
      setError("City not found. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (city) => {
    fetchWeather(city);
  };

  // Default city
  useEffect(() => {
    fetchWeather("Hyderabad");
  }, []);

  // Theme Toggle
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="app">
      <h1>🌤 Weather Application</h1>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>

      <SearchBar onSearch={handleSearch} />

      {loading && <h3>Loading weather...</h3>}

      {error && <h3>{error}</h3>}

      {weather && !loading && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
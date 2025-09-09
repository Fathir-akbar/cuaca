import axios from "axios";
import { useState, useEffect } from "react";
import "./App.css"; // panggil CSS manual

function App() {
  const API_KEY = import.meta.env.VITE_API_KEY;

  const [city, setCity] = useState("bekasi");
  const [data, setData] = useState({});

  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [city]);

  return (
    <div className="app">
      <div className="search">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Cari kota..."
        />
      </div>

      {data?.main && (
        <div className="card">
          <h2>
            {data?.name}, {data?.sys?.country}
          </h2>
          <p className="weather">{data.weather?.[0].main}</p>
          <p className="temp">{data?.main?.temp}°C</p>
          <div className="details">
            <p>Feels like: {data.main?.feels_like}°C</p>
            <p>Humidity: {data.main?.humidity}%</p>
            <p>Wind: {data.wind?.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

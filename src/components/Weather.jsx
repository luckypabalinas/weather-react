import { useState, useEffect } from "react";

export default function Weather() {
  const [weather, setWeather] = useState();

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=14.6&longitude=121.0&current_weather=true",
    )
      .then((res) => res.json())
      .then((data) => {
        setWeather(data);
      });
  }, []);

  if (!weather) {
    return <p>Loading weather...</p>;
  }

  return (
    <div>
      <h2>Weather</h2>

      <p>Latitude: {weather.latitude}</p>
      <p>Longitude: {weather.longitude}</p>

      <p>Temperature: {weather.current_weather.temperature}</p>
      <p>Wind Speed: {weather.current_weather.windspeed}</p>
      <p>Wind Direction: {weather.current_weather.winddirection}</p>
    </div>
  );
}

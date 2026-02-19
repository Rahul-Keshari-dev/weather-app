import axios from "axios";
import React, { useState } from "react";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=6190dddc4bf961ffbfef4a1a85ec7097`,
      );
      setWeather(response);
      setCity('')
    //   console.log(response);
    } catch (error) {
      console.log("Issue in fetching weather data.", error);
    }
  };
  const handleBtnClick = (e) => {
    e.preventDefault();
    fetchWeather();
  };
  return (
    <div className="min-h-screen bg-linear-to-r from-slate-900 to-slate-700 flex items-center justify-center p-4">
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 w-full max-w-sm text-white text-center shadow-2xl border border-white/30">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Weather App</h1>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter your city name"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
            }}
          />
          <button
            onClick={(e) => {
              handleBtnClick(e);
            }}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
          >
            Check
          </button>
        </div>
        {weather && (
          <>
            <div className="text-9xl mb-1">
              <img
                src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@2x.png`}
                alt="weather icon"
                className="w-40 h-40 mx-auto object-contain"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold">{weather.data.name}</h2>
              <h3 className="text-lg capitalize mb-4">
                {weather.data.weather[0].description}
              </h3>
            </div>
            <div className="text-7xl font-light mt-2">
              {Math.floor(weather.data.main.temp)}°C
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;

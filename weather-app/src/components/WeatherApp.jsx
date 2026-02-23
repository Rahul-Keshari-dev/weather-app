import axios from "axios";
import React, { useState } from "react";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");

  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=6190dddc4bf961ffbfef4a1a85ec7097`
      );
      setWeather(response);
      setCity("");
    } catch (error) {
      console.log("Issue in fetching weather data.", error);
    }
  };

  const handleBtnClick = (e) => {
    e.preventDefault();
    fetchWeather();
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 to-slate-700 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-5 sm:p-6 md:p-8 w-full max-w-xs sm:max-w-sm md:max-w-md text-white text-center shadow-2xl border border-white/30">
        
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">
          Weather App
        </h1>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Enter your city name"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 sm:px-4 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800 text-sm sm:text-base w-full"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
          />
          <button
            onClick={handleBtnClick}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer text-sm sm:text-base w-full sm:w-auto"
          >
            Check
          </button>
        </div>

        {weather && (
          <div className="mt-4 sm:mt-6">
            <img
              src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@2x.png`}
              alt="weather icon"
              className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 mx-auto object-contain"
            />

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              {weather.data.name}
            </h2>
            <h3 className="text-sm sm:text-base md:text-lg capitalize mb-3 sm:mb-4 text-gray-200">
              {weather.data.weather[0].description}
            </h3>

            <div className="text-5xl sm:text-6xl md:text-7xl font-light mt-1 sm:mt-2">
              {Math.floor(weather.data.main.temp)}°C
            </div>

            <div className="flex justify-around mt-4 sm:mt-6 text-xs sm:text-sm md:text-base text-gray-200 border-t border-white/20 pt-4">
              <div>
                <p className="font-semibold text-white text-sm sm:text-base md:text-lg">
                  {weather.data.main.humidity}%
                </p>
                <p>Humidity</p>
              </div>
              <div>
                <p className="font-semibold text-white text-sm sm:text-base md:text-lg">
                  {weather.data.wind.speed} m/s
                </p>
                <p>Wind</p>
              </div>
              <div>
                <p className="font-semibold text-white text-sm sm:text-base md:text-lg">
                  {weather.data.main.feels_like}°C
                </p>
                <p>Feels Like</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
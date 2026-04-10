import React, { useEffect, useState } from 'react';
import axios from 'axios';

const App = () => {
  const [countries, setCountries] = useState([]);
  const [searchitems, setSearchitems] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [weather, setWeather] = useState(null);
  const [apierror, setApierror] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);

  
  useEffect(() => {
    if (!searchitems.trim()) {
      setCountries([]);
      setSelectedCountry(null);
      setWeather(null);
      setApierror(null);
      return;
    }

    let isCancelled = false;

    const fetchCountries = async () => {
      try {
        const res = await axios.get(
          `https://restcountries.com/v3.1/name/${searchitems}`
        );

        if (!isCancelled) {
          setCountries(res.data);
          setSelectedCountry(null);
          setWeather(null);
          setApierror(null);
        }

      } catch (error) {
        if (isCancelled) return;

        console.error('Countries error:', error.response || error);

        if (error.response?.status === 404) {
          setCountries([]);
          setApierror('No countries found');
        } else {
          setApierror('Failed to fetch countries');
        }
      }
    };

    const delay = setTimeout(fetchCountries, 500);

    return () => {
      isCancelled = true;
      clearTimeout(delay);
    };

  }, [searchitems]);

  
  const fetchWeatherdata = async (country) => {
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    if (!apiKey) {
      setApierror("Missing API key");
      return;
    }

    const capital = country.capital?.[0];
    if (!capital) return;

    try {
      setLoadingWeather(true);
      setWeather(null);

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(capital)}&appid=${apiKey}&units=metric`;

      const res = await axios.get(url);

      setWeather(res.data);
      setApierror(null);

    } catch (error) {
      console.error("Weather error:", error);
      setApierror("Failed to fetch weather data");
    } finally {
      setLoadingWeather(false);
    }
  };

  const renderlanguages = (languages) => {
    if (!languages) return 'N/A';
    return Object.values(languages).join(', ');
  };

  const handleCountryButton = (country) => {
    setSelectedCountry(country);
    fetchWeatherdata(country);
  };

  return (
    <div>
      <h1>Countries Information App</h1>

      
      <label>
        Search for countries:
        <input
          type="text"
          value={searchitems}
          onChange={(e) => {
            const value = e.target.value;
            setSearchitems(value);

            if (!value.trim()) {
              setCountries([]);
              setSelectedCountry(null);
              setWeather(null);
              setApierror(null);
            }
          }}
        />
      </label>

      
      {searchitems && countries.length > 10 && (
        <p>Too many matches, be more specific.</p>
      )}

      
      {countries.length > 1 && countries.length <= 10 && (
        <ul>
          {countries.map((country) => (
            <li key={country.cca3}>
              {country.name.common}
              <button onClick={() => handleCountryButton(country)}>
                show
              </button>
            </li>
          ))}
        </ul>
      )}

      
      {apierror && <p style={{ color: 'red' }}>{apierror}</p>}

      
      {selectedCountry && (
        <div>
          <h2>{selectedCountry.name.common}</h2>

          <p>Capital: {selectedCountry.capital?.[0]}</p>
          <p>Area: {selectedCountry.area} km²</p>

          <h4>Languages:</h4>
          <p>{renderlanguages(selectedCountry.languages)}</p>

          <img
            src={selectedCountry.flags.png}
            alt="flag"
            width={150}
          />

          <h3>Weather in {selectedCountry.capital?.[0]}</h3>

          {loadingWeather ? (
            <p>Loading weather...</p>
          ) : weather ? (
            <div>
              <p>{weather.weather[0].description}</p>
              <p>Temperature: {weather.main.temp} °C</p>
              <p>Wind: {weather.wind.speed} m/s</p>

              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
            </div>
          ) : (
            <p>No weather data available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
import React, { useEffect, useState } from 'react'
import axios from 'axios';

const App = () => {
  const [countries, setCountries] = useState([])
  const [searchitems, setSearchitems] = useState("")

  useEffect(() => {
    if (searchitems.trim() === "") {
      return;
    }

    const fetchCountries = async () => {
      try {
        const url = `https://restcountries.com/v3.1/name/${searchitems}`;
        const response = await axios.get(url);
        console.log(response.data);
        setCountries(response.data);
      } catch (error) {
        console.error('Error fetching data:', error.data);
        setCountries([])
      }
    }
    fetchCountries();
  }, [searchitems]);

  const renderlanguages = (languages) => {
    if (Array.isArray(languages)) {
      return languages.join(', ');
    } else if (typeof languages === 'object') {
      return Object.values(languages).join(', ');
    }else {
      return 'N/A';
    }
  };

  return (
    <div>
      <h1>Countries Information App</h1>

      <label>
        Search for countries:
        <input
          type="text"
          value={searchitems}
          onChange={(e) => setSearchitems(e.target.value)}
        />
      </label>

      {/* Too many */}
      {searchitems.trim() !== "" && countries.length > 10 && (
        <p>Too many countries, please make your entry specific.</p>
      )}

      {/* List */}
      {searchitems.trim() !== "" && countries.length <= 10 && countries.length > 1 && (
        <div>
          <h2>Matching Countries:</h2>
          <ul>
            {countries.map((country) => (
              <li key={country.cca3}>{country.name.common}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Single country */}
      {searchitems.trim() !== "" && countries.length === 1 && (
        <div>
          <h3>{countries[0].name.common}</h3>
          <p>Capital: {countries[0].capital}</p>
         <p>Area: {countries[0].area} km²</p>
         <p>Language(s): {renderlanguages(countries[0].languages)}</p>
          <p>Flag:</p>
          <img src={countries[0].flags.png} alt={`Flag of ${countries[0].name.common}`} />
        </div>
      )}
    </div>
  )
}

export default App
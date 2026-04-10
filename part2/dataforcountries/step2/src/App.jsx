import React, { useEffect, useState } from 'react'
import axios from 'axios';

const App = () => {
  const [countries, setCountries] = useState([])
  const [searchitems, setSearchitems] = useState("")
  const [selectedCountry, setSelectedCountry] = useState(null);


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

const handleCountryButton=(country) => {
  setSelectedCountry(country);
  setSearchitems(country.name.common);
}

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
      {countries.length <= 10 && countries.length > 1 && (
        <div>
          <h2>Matching Countries:</h2>
          <ul>
            {countries.map((country) => (
              <li key={country.cca3}>
                {country.name.common}
                <button onClick={() => handleCountryButton(country)}>
                  show country data
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Single country */}
      {selectedCountry && (
        <div>
          <h3>{selectedCountry.name.common}</h3>
          <p>Capital: {selectedCountry.capital}</p>
         <p>Area: {selectedCountry.area} km²</p>
         <p>Language(s): {renderlanguages(selectedCountry.languages)}</p>
          <p>Flag:</p>
          <img src={selectedCountry.flags.png} alt={`Flag of ${selectedCountry.name.common}`} />
           
           <p>Coat Of Arms:</p>
          {selectedCountry.coatOfArms && selectedCountry.coatOfArms.png ? (
            <img src={selectedCountry.coatOfArms.png} 
            alt={`Coat of Arms of ${selectedCountry.name.common}`}
            width={300}
            height={250} />
          ) : (
            <p>No Coat of Arms available.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default App
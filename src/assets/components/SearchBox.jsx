import React, { useState } from 'react';

const SearchBox = ({ onSearch, loading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() && !loading) {
      onSearch(city.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && city.trim() && !loading) {
      onSearch(city.trim());
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Enter city name (e.g., London, Tokyo, New York)..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
          disabled={loading}
          aria-label="Enter city name to search for weather"
        />
        <button 
          type="submit" 
          className="search-button"
          disabled={loading || !city.trim()}
          aria-label={loading ? 'Searching for weather data' : 'Search weather'}
        >
          {loading ? (
            <>
              <span className="loading-dots">Searching</span>
              <span className="loading-animation">...</span>
            </>
          ) : (
            'Search'
          )}
        </button>
      </form>
      {!city.trim() && (
        <p className="search-hint">
          💡 Try searching for cities like: London, Tokyo, New York, Paris, Sydney
        </p>
      )}
    </div>
  );
};

export default SearchBox;

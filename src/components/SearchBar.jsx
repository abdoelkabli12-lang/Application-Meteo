import { useState } from "react"

function SearchBar({ loading, onSearch, onUseCurrentLocation }) {
  const [city, setCity] = useState("")
  const featuredCities = ["Casablanca", "London", "New York"]

  function handleSubmit(e) {
    e.preventDefault()

    if (!city.trim()) return

    onSearch(city)
  }

  function handleQuickSearch(selectedCity) {
    setCity(selectedCity)
    onSearch(selectedCity)
  }

  return (
    <div className="search-module">
      <form className="search-form" onSubmit={handleSubmit}>
        <label className="search-form__field">
          <span className="search-form__label">City or market</span>
          <input
            type="text"
            placeholder="Enter a city name"
            disabled={loading}
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </label>
        <div className="search-form__actions">
          <button type="submit" disabled={loading}>
            Load Forecast
          </button>
          <button
            type="button"
            className="search-form__secondary"
            disabled={loading}
            onClick={onUseCurrentLocation}
          >
            Use My Location
          </button>
        </div>
      </form>

      <div className="search-presets" aria-label="Popular city shortcuts">
        {featuredCities.map((featuredCity) => (
          <button
            key={featuredCity}
            type="button"
            className="search-presets__chip"
            onClick={() => handleQuickSearch(featuredCity)}
          >
            {featuredCity}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SearchBar

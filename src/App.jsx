import { useState } from 'react'
import SearchBar from "./components/SearchBar"
import CurrentWeather from "./components/CurrentWeather"
import HourlyForecast from "./components/HourlyForecast"
import {
  getCoordinates,
  getCurrentLocationLabel,
  getWeather,
} from "./services/WeatherService"

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loadingMessage, setLoadingMessage] = useState("")
  const [error, setError] = useState("")

  function resetForecastState() {
    setError("")
    setWeatherData(null)
    setLocation(null)
  }

  async function handleSearch(city){
    try {
      setLoading(true)
      setLoadingMessage("Refreshing the latest forecast package...")
      resetForecastState()

      const coords = await getCoordinates(city)
      const weather = await getWeather(coords.latitude, coords.longitude)

      setLocation(coords)
      setWeatherData(weather)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
      setLoadingMessage("")
    }
  }

  function getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by this browser"))
        return
      }

      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      })
    })
  }

  async function handleUseCurrentLocation() {
    try {
      setLoading(true)
      setLoadingMessage("Detecting your location and loading the local forecast...")
      resetForecastState()

      const position = await getCurrentPosition()
      const { latitude, longitude } = position.coords
      const weather = await getWeather(latitude, longitude)
      const coords = getCurrentLocationLabel(latitude, longitude)

      setLocation(coords)
      setWeatherData(weather)
    } catch (err) {
      if (err.code === 1) {
        setError("Location access was denied. Please allow it and try again.")
      } else if (err.code === 2) {
        setError("Your location could not be determined right now.")
      } else if (err.code === 3) {
        setError("Location detection timed out. Please try again.")
      } else if (err.message === "Failed to fetch") {
        setError("The weather service could not be reached. Please check your connection and try again.")
      } else {
        setError(err.message || "Unable to load your current location.")
      }
    } finally {
      setLoading(false)
      setLoadingMessage("")
    }
  }

  return (
    <div className="app-shell">
      <div className="app-shell__glow app-shell__glow--left" />
      <div className="app-shell__glow app-shell__glow--right" />

      <main className="app">
        <header className="masthead panel">
          <div>
            <p className="eyebrow">Meteo Mania Studio</p>
            <h1>Professional weather briefings for any city.</h1>
            <p className="masthead__description">
              A cleaner forecast desk for live conditions, hourly outlooks, and
              on-air-ready presentation.
            </p>
          </div>

          <div className="masthead__highlights">
            <div className="highlight-chip">
              <span className="highlight-chip__label">Live Feed</span>
              <strong>Current conditions</strong>
            </div>
            <div className="highlight-chip">
              <span className="highlight-chip__label">Forecast Deck</span>
              <strong>Next 6 hours</strong>
            </div>
            <div className="highlight-chip">
              <span className="highlight-chip__label">Coverage</span>
              <strong>Global city lookup</strong>
            </div>
          </div>
        </header>

        <section className="panel search-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Forecast Search</p>
              <h2>Build the next segment</h2>
            </div>
            {location && (
              <p className="section-heading__meta">
                Active market: {location.name}, {location.country}
              </p>
            )}
          </div>

          <SearchBar
            loading={loading}
            onSearch={handleSearch}
            onUseCurrentLocation={handleUseCurrentLocation}
          />

          {loading && (
            <div className="status-card">
              <span className="status-card__dot" />
              {loadingMessage}
            </div>
          )}

          {error && <div className="status-card status-card--error">{error}</div>}
        </section>

        {weatherData && location ? (
          <div className="dashboard-grid">
            <CurrentWeather location={location} current={weatherData.current} />
            <HourlyForecast hourly={weatherData.hourly} />
          </div>
        ) : (
          <section className="panel empty-state">
            <div>
              <p className="eyebrow">Ready To Air</p>
              <h2>Search for a city to load the forecast desk.</h2>
              <p className="empty-state__copy">
                You&apos;ll get a polished current-conditions overview plus a
                concise hourly timeline that feels more like a broadcast product
                than a basic weather widget.
              </p>
            </div>

            <div className="empty-state__grid">
              <article className="empty-card">
                <span className="empty-card__tag">Overview</span>
                <strong>Current temperature, wind, humidity, and condition.</strong>
              </article>
              <article className="empty-card">
                <span className="empty-card__tag">Timeline</span>
                <strong>Six upcoming hourly snapshots with quick scanning.</strong>
              </article>
              <article className="empty-card">
                <span className="empty-card__tag">Presentation</span>
                <strong>Sharper hierarchy, spacing, and weather-desk styling.</strong>
              </article>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App

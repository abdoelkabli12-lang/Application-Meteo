import { formatForecastDate, getWeatherInfo } from "../utils/weather"

function CurrentWeather({ location, current }) {
  const weather = getWeatherInfo(current.weather_code)
  const metrics = [
    {
      label: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      note: "Air moisture",
    },
    {
      label: "Wind Speed",
      value: `${Math.round(current.wind_speed_10m)} km/h`,
      note: "Surface flow",
    },
    {
      label: "Coordinates",
      value: `${location.latitude.toFixed(2)}, ${location.longitude.toFixed(2)}`,
      note: "Live map position",
    },
    {
      label: "Updated",
      value: formatForecastDate(current.time),
      note: "Local forecast time",
    },
  ]

  return (
    <section className={`panel current-weather tone-${weather.tone}`}>
      <div className="current-weather__hero">
        <div>
          <p className="eyebrow">Live Conditions</p>
          <h2>
            {location.name}, {location.country}
          </h2>
          <p className="current-weather__timestamp">
            {formatForecastDate(current.time)}
          </p>
        </div>

        <div className="condition-badge">
          <span className="condition-badge__marker">{weather.marker}</span>
          <span>{weather.label}</span>
        </div>
      </div>

      <div className="current-weather__body">
        <div className="current-weather__temperature-block">
          <div className="current-weather__temperature">
            {Math.round(current.temperature_2m)}°
          </div>
          <p className="current-weather__summary">{weather.summary}</p>
        </div>

        <div className="current-weather__metrics">
          {metrics.map((metric) => (
            <article key={metric.label} className="metric-card">
              <span className="metric-card__label">{metric.label}</span>
              <strong>{metric.value}</strong>
              <p>{metric.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CurrentWeather

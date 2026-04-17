import { formatForecastHour, getWeatherInfo } from "../utils/weather"

function HourlyForecast({ hourly }) {
  const now = new Date()

  const forecast = hourly.time
    .map((time, index) => ({
      time,
      temperature: hourly.temperature_2m[index],
      weatherCode: hourly.weather_code[index],
      windSpeed: hourly.wind_speed_10m[index],
    }))
    .filter((item) => new Date(item.time) > now)
    .slice(0, 6)

  const temperatures = forecast.map((item) => item.temperature)
  const maxTemp = temperatures.length ? Math.max(...temperatures) : null
  const minTemp = temperatures.length ? Math.min(...temperatures) : null

  return (
    <section className="panel hourly-forecast">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Hourly Desk</p>
          <h2>Next 6 hours</h2>
        </div>
        {minTemp !== null && maxTemp !== null && (
          <p className="section-heading__meta">
            Temperature range {Math.round(minTemp)}° to {Math.round(maxTemp)}°
          </p>
        )}
      </div>

      {forecast.length ? (
        <div className="forecast-grid">
          {forecast.map((item) => {
            const weather = getWeatherInfo(item.weatherCode)
            const level =
              maxTemp === minTemp
                ? 100
                : ((item.temperature - minTemp) / (maxTemp - minTemp)) * 100

            return (
              <article key={item.time} className={`forecast-card tone-${weather.tone}`}>
                <div className="forecast-card__topline">
                  <span className="forecast-card__hour">
                    {formatForecastHour(item.time)}
                  </span>
                  <span className="forecast-card__marker">{weather.marker}</span>
                </div>

                <div className="forecast-card__temperature">
                  {Math.round(item.temperature)}°
                </div>
                <p className="forecast-card__condition">{weather.label}</p>

                <div className="forecast-card__bar">
                  <span style={{ width: `${Math.max(level, 12)}%` }} />
                </div>

                <div className="forecast-card__footer">
                  <span>Wind</span>
                  <strong>{Math.round(item.windSpeed)} km/h</strong>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="status-card">
          <span className="status-card__dot" />
          No additional hourly slots are available for the rest of today.
        </div>
      )}
    </section>
  )
}

export default HourlyForecast

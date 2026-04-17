async function fetchJson(url, fallbackMessage) {
  let response

  try {
    response = await fetch(url)
  } catch {
    throw new Error(fallbackMessage)
  }

  let data = null

  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const reason = data?.reason || data?.message || fallbackMessage
    throw new Error(reason)
  }

  return data
}

export async function getCoordinates(city) {
  const data = await fetchJson(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    ,
    "Unable to reach the location service right now."
  )

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found")
  }

  const place = data.results[0]

  return {
    name: place.name,
    country: place.country,
    latitude: place.latitude,
    longitude: place.longitude,
  }
}

export function getCurrentLocationLabel(latitude, longitude) {
  return {
    name: "Current location",
    country: `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`,
    latitude,
    longitude,
  }
}

export async function getWeather(latitude, longitude){
  return fetchJson(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&hourly=temperature_2m,weather_code,wind_speed_10m&forecast_days=1&timezone=auto`,
    "Unable to reach the weather service right now."
  )
}

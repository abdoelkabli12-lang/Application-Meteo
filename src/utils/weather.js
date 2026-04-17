const weatherCodes = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
}

export function getWeatherInfo(code) {
  if ([0, 1].includes(code)) {
    return {
      label: weatherCodes[code],
      tone: "sunny",
      marker: "CLEAR",
      summary: "High visibility and stable conditions across the city.",
    }
  }

  if ([2, 3].includes(code)) {
    return {
      label: weatherCodes[code],
      tone: "cloudy",
      marker: "CLOUD",
      summary: "Cloud cover is in place, but conditions remain manageable.",
    }
  }

  if ([45, 48].includes(code)) {
    return {
      label: weatherCodes[code],
      tone: "mist",
      marker: "FOG",
      summary: "Reduced visibility is the main factor to watch right now.",
    }
  }

  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return {
      label: weatherCodes[code],
      tone: "rainy",
      marker: "RAIN",
      summary: "Wet conditions are active, so travel pace may be slower.",
    }
  }

  if ([71, 73, 75].includes(code)) {
    return {
      label: weatherCodes[code],
      tone: "snowy",
      marker: "SNOW",
      summary: "Cold air is driving wintry conditions in the forecast.",
    }
  }

  if (code === 95) {
    return {
      label: weatherCodes[code],
      tone: "storm",
      marker: "STORM",
      summary: "Convective activity is present with more volatile weather.",
    }
  }

  return {
    label: weatherCodes[code] || "Unknown",
    tone: "cloudy",
    marker: "WX",
    summary: "Conditions are updating, with limited classification available.",
  }
}

export function formatForecastDate(dateTime) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(dateTime))
}

export function formatForecastHour(dateTime) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
  }).format(new Date(dateTime))
}

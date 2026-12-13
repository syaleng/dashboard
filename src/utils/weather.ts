import type { AirQualityResponse, DayForecast, HourForecast, WeatherResponse } from '../types/weather'

export function toFahrenheit(celsius: number): number { return (celsius * 9) / 5 + 32 }
export function formatTemperature(value: number, unit: 'C' | 'F', rounded = true): string {
  const converted = unit === 'F' ? toFahrenheit(value) : value
  return `${rounded ? Math.round(converted) : converted.toFixed(1)}°`
}

export function getWeatherLabel(code: number): string {
  if (code === 0) return 'Clear sky'
  if (code <= 2) return 'Partly cloudy'
  if (code === 3) return 'Overcast'
  if (code <= 48) return 'Foggy'
  if (code <= 57) return 'Drizzle'
  if (code <= 67) return 'Rain'
  if (code <= 77) return 'Snow'
  if (code <= 82) return 'Rain showers'
  if (code <= 86) return 'Snow showers'
  if (code >= 95) return 'Thunderstorms'
  return 'Mixed conditions'
}

export function getWeatherMood(code: number): 'sun' | 'cloud' | 'rain' | 'snow' | 'storm' | 'fog' {
  if (code === 0) return 'sun'
  if (code <= 3) return 'cloud'
  if (code <= 48) return 'fog'
  if (code <= 67 || (code >= 80 && code <= 82)) return 'rain'
  if (code <= 86) return 'snow'
  return 'storm'
}

export function mapHourly(weather: WeatherResponse, date: string): HourForecast[] {
  return weather.hourly.time.flatMap((time, index) => time.startsWith(date) ? [{
    time, temperature: weather.hourly.temperature_2m[index] ?? 0,
    apparentTemperature: weather.hourly.apparent_temperature[index] ?? 0,
    humidity: weather.hourly.relative_humidity_2m[index] ?? 0,
    precipitationProbability: weather.hourly.precipitation_probability[index] ?? 0,
    precipitation: weather.hourly.precipitation[index] ?? 0,
    weatherCode: weather.hourly.weather_code[index] ?? 0,
    windSpeed: weather.hourly.wind_speed_10m[index] ?? 0,
    windDirection: weather.hourly.wind_direction_10m[index] ?? 0,
    pressure: weather.hourly.pressure_msl[index] ?? 0,
    uvIndex: weather.hourly.uv_index[index] ?? 0,
    visibility: weather.hourly.visibility[index] ?? 0,
  }] : [])
}

export function mapDaily(weather: WeatherResponse): DayForecast[] {
  return weather.daily.time.map((date, index) => ({
    date, weatherCode: weather.daily.weather_code[index] ?? 0,
    max: weather.daily.temperature_2m_max[index] ?? 0, min: weather.daily.temperature_2m_min[index] ?? 0,
    sunrise: weather.daily.sunrise[index] ?? '', sunset: weather.daily.sunset[index] ?? '',
    uvIndex: weather.daily.uv_index_max[index] ?? 0,
    precipitationProbability: weather.daily.precipitation_probability_max[index] ?? 0,
    windSpeed: weather.daily.wind_speed_10m_max[index] ?? 0,
  }))
}

export function currentAirQuality(air: AirQualityResponse | null): { aqi: number | null; pm25: number | null } {
  if (!air) return { aqi: null, pm25: null }
  if (air.current) return { aqi: air.current.us_aqi ?? null, pm25: air.current.pm2_5 ?? null }
  const index = air.hourly?.time.findIndex((time) => time.slice(0, 13) === new Date().toISOString().slice(0, 13)) ?? -1
  return index < 0 ? { aqi: null, pm25: null } : { aqi: air.hourly?.us_aqi[index] ?? null, pm25: air.hourly?.pm2_5[index] ?? null }
}

export function formatHour(iso: string): string {
  return new Intl.DateTimeFormat('en', { hour: 'numeric' }).format(new Date(iso))
}

export function formatDate(date: string, options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' }): string {
  if (!isValidDateKey(date)) return 'Date unavailable'
  return new Intl.DateTimeFormat('en', options).format(new Date(`${date}T12:00:00`))
}

export function isValidDateKey(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const [year, month, day] = date.split('-').map(Number)
  const parsed = new Date(year, month - 1, day, 12)
  return parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === day
}

export function localDateKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function getAqiLabel(aqi: number | null): string {
  if (aqi === null) return 'Unavailable'
  if (aqi <= 50) return 'Good'
  if (aqi <= 100) return 'Moderate'
  if (aqi <= 150) return 'Sensitive groups'
  if (aqi <= 200) return 'Unhealthy'
  if (aqi <= 300) return 'Very unhealthy'
  return 'Hazardous'
}

export function findDay(days: DayForecast[], date: string): DayForecast | undefined {
  return days.find((day) => day.date === date)
}

import type { AirQualityResponse, Location, WeatherBundle, WeatherResponse } from '../types/weather'

const weatherBase = 'https://api.open-meteo.com/v1/forecast'
const airBase = 'https://air-quality-api.open-meteo.com/v1/air-quality'
const geoBase = 'https://geocoding-api.open-meteo.com/v1/search'

const currentFields = 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,visibility'
const hourlyFields = 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,uv_index,visibility'
const dailyFields = 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max,wind_speed_10m_max'

async function readJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Weather service returned ${response.status}. Please try again.`)
  return response.json() as Promise<T>
}

export async function fetchWeather(location: Pick<Location, 'latitude' | 'longitude'>): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: String(location.latitude), longitude: String(location.longitude),
    current: currentFields, hourly: hourlyFields, daily: dailyFields,
    forecast_days: '16', timezone: 'auto', temperature_unit: 'celsius', wind_speed_unit: 'kmh',
  })
  return readJson<WeatherResponse>(`${weatherBase}?${params}`)
}

export async function fetchAirQuality(location: Pick<Location, 'latitude' | 'longitude'>): Promise<AirQualityResponse | null> {
  const params = new URLSearchParams({
    latitude: String(location.latitude), longitude: String(location.longitude),
    current: 'us_aqi,pm2_5', hourly: 'us_aqi,pm2_5', timezone: 'auto',
  })
  try { return await readJson<AirQualityResponse>(`${airBase}?${params}`) } catch { return null }
}

export async function fetchWeatherBundle(location: Pick<Location, 'latitude' | 'longitude'>): Promise<WeatherBundle> {
  const [weather, airQuality] = await Promise.all([fetchWeather(location), fetchAirQuality(location)])
  return { weather, airQuality }
}

export async function searchLocations(query: string): Promise<Location[]> {
  const cleaned = query.trim()
  if (cleaned.length < 2) return []
  const params = new URLSearchParams({ name: cleaned, count: '6', language: 'en', format: 'json' })
  const result = await readJson<{ results?: Array<Omit<Location, 'id' | 'timezone'> & { id: number; timezone?: string }> }>(`${geoBase}?${params}`)
  return (result.results ?? []).map((item) => ({ ...item, id: String(item.id), timezone: item.timezone ?? 'auto' }))
}

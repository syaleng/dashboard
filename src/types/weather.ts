export interface Location {
  id: string
  name: string
  country: string
  admin1?: string
  latitude: number
  longitude: number
  timezone: string
}

export interface WeatherResponse {
  latitude: number
  longitude: number
  timezone: string
  current: {
    time: string
    temperature_2m: number
    relative_humidity_2m: number
    apparent_temperature: number
    is_day: number
    precipitation: number
    weather_code: number
    cloud_cover: number
    pressure_msl: number
    wind_speed_10m: number
    wind_direction_10m: number
    visibility: number
  }
  hourly: {
    time: string[]
    temperature_2m: number[]
    apparent_temperature: number[]
    relative_humidity_2m: number[]
    precipitation_probability: number[]
    precipitation: number[]
    weather_code: number[]
    wind_speed_10m: number[]
    wind_direction_10m: number[]
    pressure_msl: number[]
    uv_index: number[]
    visibility: number[]
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
    sunrise: string[]
    sunset: string[]
    uv_index_max: number[]
    precipitation_probability_max: number[]
    wind_speed_10m_max: number[]
  }
}

export interface AirQualityResponse {
  current?: { us_aqi?: number; pm2_5?: number; time: string }
  hourly?: { time: string[]; us_aqi: number[]; pm2_5: number[] }
}

export interface WeatherBundle {
  weather: WeatherResponse
  airQuality: AirQualityResponse | null
}

export interface HourForecast {
  time: string
  temperature: number
  apparentTemperature: number
  humidity: number
  precipitationProbability: number
  precipitation: number
  weatherCode: number
  windSpeed: number
  windDirection: number
  pressure: number
  uvIndex: number
  visibility: number
}

export interface DayForecast {
  date: string
  weatherCode: number
  max: number
  min: number
  sunrise: string
  sunset: string
  uvIndex: number
  precipitationProbability: number
  windSpeed: number
}

export type WeatherMetric = 'overview' | 'precipitation' | 'wind' | 'air' | 'humidity' | 'pressure' | 'uv' | 'visibility'
export type TemperatureUnit = 'C' | 'F'

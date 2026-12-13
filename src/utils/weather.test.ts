import { describe, expect, it } from 'vitest'
import { findDay, formatTemperature, getAqiLabel, getWeatherLabel, mapHourly, toFahrenheit } from './weather'
import type { WeatherResponse } from '../types/weather'

describe('temperature and weather utilities', () => {
  it('converts Celsius to Fahrenheit and formats either unit', () => {
    expect(toFahrenheit(0)).toBe(32)
    expect(formatTemperature(20, 'F')).toBe('68°')
    expect(formatTemperature(20, 'C')).toBe('20°')
  })

  it('maps weather codes and air quality bands to readable labels', () => {
    expect(getWeatherLabel(0)).toBe('Clear sky')
    expect(getWeatherLabel(61)).toBe('Rain')
    expect(getAqiLabel(24)).toBe('Good')
    expect(getAqiLabel(null)).toBe('Unavailable')
  })

  it('maps only the requested date from hourly API data', () => {
    const weather = {
      hourly: {
        time: ['2026-12-13T00:00', '2026-12-13T01:00', '2026-12-14T00:00'],
        temperature_2m: [1, 2, 3], apparent_temperature: [0, 1, 2], relative_humidity_2m: [60, 61, 62],
        precipitation_probability: [5, 8, 9], precipitation: [0, 0, 0], weather_code: [0, 1, 2],
        wind_speed_10m: [2, 3, 4], wind_direction_10m: [20, 30, 40], pressure_msl: [1010, 1011, 1012], uv_index: [0, 0, 0], visibility: [10000, 9000, 8000],
      },
    } as unknown as WeatherResponse
    expect(mapHourly(weather, '2026-12-13')).toHaveLength(2)
    expect(mapHourly(weather, '2026-12-13')[1].temperature).toBe(2)
    expect(findDay([], '2026-12-13')).toBeUndefined()
  })
})

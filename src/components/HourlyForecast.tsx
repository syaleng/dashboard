import { lazy, Suspense, useMemo } from 'react'
import { formatHour, formatTemperature } from '../utils/weather'
import type { HourForecast, TemperatureUnit } from '../types/weather'
import { WeatherIcon } from './WeatherIcon'

const HourlyTemperatureChart = lazy(() => import('./HourlyTemperatureChart'))

interface HourlyForecastProps { hours: HourForecast[]; unit: TemperatureUnit; dateLabel: string }
export function HourlyForecast({ hours, unit, dateLabel }: HourlyForecastProps) {
  const points = useMemo(() => hours.map((hour) => ({ ...hour, label: formatHour(hour.time), chartTemp: unit === 'F' ? (hour.temperature * 9) / 5 + 32 : hour.temperature })), [hours, unit])
  const tickValues = points.filter((_, index) => index % 3 === 0).map((point) => point.label)
  return <section className="panel hourly-panel" aria-labelledby="hourly-title"><div className="section-heading"><div><span className="eyebrow">HOUR BY HOUR</span><h2 id="hourly-title">Hourly forecast</h2></div><span className="date-chip">{dateLabel}</span></div>
    {hours.length === 0 ? <div className="empty-state">Hourly forecast is unavailable for this date.</div> : <>
      <div className="hourly-rail">{hours.filter((_, index) => index % 2 === 0).map((hour) => <div className="hour-item" key={hour.time}><span className="hour-label">{formatHour(hour.time)}</span><WeatherIcon code={hour.weatherCode} size={22} /><strong>{formatTemperature(hour.temperature, unit)}</strong><span className="hour-rain">{Math.round(hour.precipitationProbability)}% <span>rain</span></span></div>)}</div>
      <div className="chart-wrap" aria-label="Hourly temperature chart"><Suspense fallback={<div className="chart-loading" /> }><HourlyTemperatureChart points={points} unit={unit} ticks={tickValues} /></Suspense></div>
    </>}
  </section>
}

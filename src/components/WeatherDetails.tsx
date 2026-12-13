import { Activity, ArrowDown, ArrowUp, Droplets, Eye, Gauge, Sun, Wind, CloudRain } from 'lucide-react'
import type { AirQualityResponse, DayForecast, HourForecast, TemperatureUnit, WeatherMetric } from '../types/weather'
import { currentAirQuality, formatTemperature, getAqiLabel } from '../utils/weather'

interface WeatherDetailsProps { hour?: HourForecast; day?: DayForecast; air: AirQualityResponse | null; unit: TemperatureUnit; activeMetric: WeatherMetric }

export function WeatherDetails({ hour, day, air, unit, activeMetric }: WeatherDetailsProps) {
  const quality = currentAirQuality(air)
  const details = [
    { id: 'humidity', label: 'Humidity', value: hour ? `${hour.humidity}%` : '—', caption: 'Relative humidity', Icon: Droplets, progress: hour?.humidity },
    { id: 'wind', label: 'Wind', value: hour ? `${Math.round(hour.windSpeed)} km/h` : '—', caption: hour ? `${Math.round(hour.windDirection)}° direction` : 'Speed & direction', Icon: Wind, progress: hour ? Math.min(hour.windSpeed * 2, 100) : undefined },
    { id: 'pressure', label: 'Pressure', value: hour ? `${Math.round(hour.pressure)} hPa` : '—', caption: 'Sea level pressure', Icon: Gauge },
    { id: 'uv', label: 'UV index', value: hour ? hour.uvIndex.toFixed(1) : '—', caption: 'Current intensity', Icon: Sun, progress: hour ? Math.min(hour.uvIndex * 10, 100) : undefined },
    { id: 'visibility', label: 'Visibility', value: hour ? `${(hour.visibility / 1000).toFixed(1)} km` : '—', caption: 'Horizontal visibility', Icon: Eye },
    { id: 'precipitation', label: 'Precipitation', value: hour ? `${Math.round(hour.precipitationProbability)}%` : '—', caption: hour ? `${hour.precipitation.toFixed(1)} mm expected` : 'Chance of rain', Icon: CloudRain, progress: hour?.precipitationProbability },
    { id: 'air', label: 'Air quality', value: quality.aqi === null ? '—' : `${Math.round(quality.aqi)} AQI`, caption: getAqiLabel(quality.aqi), Icon: Activity, progress: quality.aqi === null ? undefined : Math.min(quality.aqi / 3, 100) },
  ]
  const ordered = activeMetric === 'overview' ? details : [...details.filter((item) => item.id === activeMetric), ...details.filter((item) => item.id !== activeMetric)]
  return <section className="details-section" aria-labelledby="details-title"><div className="section-heading details-heading"><div><span className="eyebrow">AT A GLANCE</span><h2 id="details-title">Weather details</h2></div><span className="detail-context">{day ? `For ${new Intl.DateTimeFormat('en', { weekday: 'long' }).format(new Date(`${day.date}T12:00:00`))}` : 'Current conditions'}</span></div>
    <div className="details-grid">{ordered.map(({ id, label, value, caption, Icon, progress }) => <article className={`detail-card ${activeMetric === id ? 'detail-focused' : ''}`} key={id}><div className="detail-top"><span className={`detail-icon detail-${id}`}><Icon size={18} strokeWidth={1.8} /></span>{activeMetric === id && <span className="focus-dot" />}</div><span className="detail-label">{label}</span><strong className="detail-value">{value}</strong><span className="detail-caption">{caption}</span>{progress !== undefined && <div className="detail-progress"><span style={{ width: `${Math.max(4, progress)}%` }} /></div>}{id === 'wind' && hour && <div className="wind-mini"><ArrowDown size={12} style={{ transform: `rotate(${hour.windDirection}deg)` }} /> Wind direction</div>}{id === 'air' && quality.pm25 !== null && <span className="detail-extra">PM2.5 {quality.pm25.toFixed(1)} µg/m³</span>}</article>)}</div>
    {day && <div className="sun-times"><div><span className="sun-icon sunrise-icon"><ArrowUp size={16} /></span><span><small>Sunrise</small><strong>{day.sunrise ? new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(day.sunrise)) : '—'}</strong></span></div><div className="sun-path"><span /></div><div><span className="sun-icon sunset-icon"><ArrowDown size={16} /></span><span><small>Sunset</small><strong>{day.sunset ? new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(day.sunset)) : '—'}</strong></span></div><span className="feels-like">Feels like <b>{hour ? formatTemperature(hour.apparentTemperature, unit) : '—'}</b></span></div>}
  </section>
}

import { CalendarDays, ChevronRight } from 'lucide-react'
import type { DayForecast, TemperatureUnit } from '../types/weather'
import { formatDate, formatTemperature, getWeatherLabel } from '../utils/weather'
import { WeatherIcon } from './WeatherIcon'

interface WeeklyForecastProps { days: DayForecast[]; selectedDate: string; onSelect: (date: string) => void; unit: TemperatureUnit }
export function WeeklyForecast({ days, selectedDate, onSelect, unit }: WeeklyForecastProps) {
  return <section className="panel forecast-panel" aria-labelledby="weekly-title"><div className="section-heading"><div><span className="eyebrow">THE DAYS AHEAD</span><h2 id="weekly-title">16-day forecast</h2></div><span className="section-note"><CalendarDays size={15} /> Updated live</span></div>
    <div className="forecast-strip">{days.slice(0, 7).map((day, index) => <button key={day.date} className={`forecast-day ${day.date === selectedDate ? 'selected' : ''}`} onClick={() => onSelect(day.date)} aria-pressed={day.date === selectedDate} title={`${getWeatherLabel(day.weatherCode)} · ${formatDate(day.date)}`}><span className="forecast-weekday">{index === 0 ? 'Today' : formatDate(day.date, { weekday: 'short' })}</span><span className="forecast-date">{formatDate(day.date, { month: 'short', day: 'numeric' })}</span><WeatherIcon code={day.weatherCode} size={29} /><span className="forecast-condition">{getWeatherLabel(day.weatherCode)}</span><span className="forecast-temps"><strong>{formatTemperature(day.max, unit)}</strong><span>{formatTemperature(day.min, unit)}</span></span></button>)}</div>
    <button className="text-link forecast-more" onClick={() => document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>View full calendar <ChevronRight size={15} /></button>
  </section>
}

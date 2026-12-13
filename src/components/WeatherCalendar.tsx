import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'
import type { DayForecast, TemperatureUnit } from '../types/weather'
import { findDay, formatDate, formatTemperature, getWeatherLabel, isValidDateKey, localDateKey } from '../utils/weather'
import { WeatherIcon } from './WeatherIcon'

interface WeatherCalendarProps { days: DayForecast[]; selectedDate: string; onSelect: (date: string) => void; unit: TemperatureUnit }
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export function WeatherCalendar({ days, selectedDate, onSelect, unit }: WeatherCalendarProps) {
  const selectedKey = isValidDateKey(selectedDate) ? selectedDate : localDateKey()
  const [monthOverride, setMonthOverride] = useState<Date | null>(null)
  const shownMonth = useMemo(() => monthOverride ?? new Date(`${selectedKey}T12:00:00`), [monthOverride, selectedKey])
  const cells = useMemo(() => {
    const first = new Date(shownMonth.getFullYear(), shownMonth.getMonth(), 1, 12)
    const mondayOffset = (first.getDay() + 6) % 7
    const gridStart = new Date(first)
    gridStart.setDate(1 - mondayOffset)
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(gridStart)
      date.setDate(gridStart.getDate() + index)
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
      return { key, date, day: findDay(days, key), inMonth: date.getMonth() === shownMonth.getMonth() }
    })
  }, [days, shownMonth])
  const selectedForecast = findDay(days, selectedKey)
  const changeMonth = (offset: number) => {
    const base = monthOverride ?? shownMonth
    setMonthOverride(new Date(base.getFullYear(), base.getMonth() + offset, 1, 12))
  }

  return <section id="calendar" className="panel calendar-panel" aria-labelledby="calendar-title"><div className="section-heading"><div><span className="eyebrow">PLAN AHEAD</span><h2 id="calendar-title">Weather calendar</h2></div><CalendarDays className="heading-icon" size={20} /></div>
    <div className="calendar-navigation"><button className="icon-button" aria-label="Previous month" onClick={() => changeMonth(-1)}><ChevronLeft size={18} /></button><strong>{new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(shownMonth)}</strong><button className="icon-button" aria-label="Next month" onClick={() => changeMonth(1)}><ChevronRight size={18} /></button></div>
    <div className="calendar-grid" role="grid" aria-label="Monthly forecast calendar"><div className="calendar-weekdays" role="row">{weekdays.map((day) => <span role="columnheader" key={day}>{day}</span>)}</div><div className="calendar-days">{cells.map(({ key, date, day, inMonth }) => <button key={key} role="gridcell" aria-selected={selectedKey === key} className={`calendar-day ${inMonth ? '' : 'outside-month'} ${selectedKey === key ? 'calendar-selected' : ''} ${day ? 'has-data' : ''}`} onClick={() => onSelect(key)} title={day ? `${formatDate(key)} · ${getWeatherLabel(day.weatherCode)} · ${formatTemperature(day.max, unit)} / ${formatTemperature(day.min, unit)}` : `${formatDate(key)} · Forecast unavailable`}><span className="calendar-date-number">{date.getDate()}</span>{day ? <><WeatherIcon code={day.weatherCode} size={17} /><span className="calendar-temps"><b>{formatTemperature(day.max, unit)}</b><small>{formatTemperature(day.min, unit)}</small></span></> : <span className="calendar-unavailable">—</span>}</button>)}</div></div>
    <div className={`calendar-insight ${selectedForecast ? '' : 'unavailable'}`}><span className="insight-weather">{selectedForecast ? <WeatherIcon code={selectedForecast.weatherCode} size={24} /> : <CalendarDays size={21} />}</span><div><strong>{formatDate(selectedKey, { weekday: 'long', month: 'long', day: 'numeric' })}</strong><span>{selectedForecast ? `${getWeatherLabel(selectedForecast.weatherCode)} · High ${formatTemperature(selectedForecast.max, unit)} · Low ${formatTemperature(selectedForecast.min, unit)}` : 'Forecast unavailable for this date'}</span></div><span className="insight-status">{selectedForecast ? 'LIVE' : '—'}</span></div>
    <p className="calendar-footnote">Forecast data is available for up to 16 days. Later dates are left blank.</p>
  </section>
}

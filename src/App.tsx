import { useEffect, useMemo, useState } from 'react'
import { AlertCircle, CloudSun, MapPin, Sunrise, Sunset } from 'lucide-react'
import { Header } from './components/Header'
import { HourlyForecast } from './components/HourlyForecast'
import { MetricTabs } from './components/MetricTabs'
import { WeatherCalendar } from './components/WeatherCalendar'
import { WeatherDetails } from './components/WeatherDetails'
import { WeatherIcon } from './components/WeatherIcon'
import { WeeklyForecast } from './components/WeeklyForecast'
import { useWeather } from './hooks/useWeather'
import type { Location, TemperatureUnit, WeatherMetric } from './types/weather'
import { findDay, formatDate, formatTemperature, getWeatherLabel, mapDaily, mapHourly } from './utils/weather'
import './styles.css'

const defaultLocation: Location = { id: '1149361', name: 'Kabul', country: 'Afghanistan', latitude: 34.5281, longitude: 69.1723, timezone: 'Asia/Kabul' }

function readStored<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback } catch { return fallback }
}

export default function App() {
  const [location, setLocation] = useState<Location>(() => readStored('weatherly-location', defaultLocation))
  const [favorites, setFavorites] = useState<Location[]>(() => readStored('weatherly-favorites', []))
  const [unit, setUnit] = useState<TemperatureUnit>(() => readStored('weatherly-unit', 'C'))
  const [dark, setDark] = useState<boolean>(() => readStored('weatherly-dark', false))
  const [activeMetric, setActiveMetric] = useState<WeatherMetric>('overview')
  const { data, loading, refreshing, error, refresh } = useWeather(location)

  useEffect(() => { localStorage.setItem('weatherly-location', JSON.stringify(location)) }, [location])
  useEffect(() => { localStorage.setItem('weatherly-favorites', JSON.stringify(favorites)) }, [favorites])
  useEffect(() => { localStorage.setItem('weatherly-unit', JSON.stringify(unit)) }, [unit])
  useEffect(() => { localStorage.setItem('weatherly-dark', JSON.stringify(dark)); document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])

  const days = useMemo(() => data ? mapDaily(data.weather) : [], [data])
  const today = days.find((day) => day.date === data?.weather.current.time.slice(0, 10)) ?? days[0]
  const [selectedDate, setSelectedDate] = useState('')
  const activeDate = selectedDate || today?.date || ''
  const selectedDay = findDay(days, activeDate)
  const hours = useMemo(() => data ? mapHourly(data.weather, activeDate) : [], [data, activeDate])
  const current = data?.weather.current
  const mainHour = hours.find((hour) => hour.time.slice(0, 13) === current?.time.slice(0, 13)) ?? hours[0]
  const selectLocation = (next: Location) => { setLocation(next); setActiveMetric('overview') }
  const toggleFavorite = (place: Location) => setFavorites((currentFavorites) => currentFavorites.some((item) => item.id === place.id) ? currentFavorites.filter((item) => item.id !== place.id) : [...currentFavorites, place])

  return <div id="top" className="app-shell">
    <Header location={location} onSelectLocation={selectLocation} onRefresh={refresh} refreshing={refreshing} unit={unit} onUnitChange={setUnit} dark={dark} onThemeToggle={() => setDark((value) => !value)} favorites={favorites} onFavoriteToggle={toggleFavorite} />
    <main className="dashboard">
      <div className="page-intro"><div><span className="eyebrow">YOUR PERSONAL FORECAST</span><h1>Weather, at a glance<span>.</span></h1></div><p>Thoughtful forecasts for wherever the day takes you.</p></div>
      {error && <div className="error-banner" role="alert"><AlertCircle size={17} /><span>{error}</span><button onClick={refresh}>Try again</button></div>}
      <section className="top-grid" aria-label="Current weather and forecast">
        <article className="hero-card">
          <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
          <div className="hero-topline"><div className="hero-location"><MapPin size={16} /><span>{location.name}{location.admin1 ? `, ${location.admin1}` : ''}</span><i>·</i><span>{location.country}</span></div><span className="live-status"><span /> LIVE</span></div>
          {loading && !data ? <div className="hero-loading"><div className="skeleton skeleton-temp" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line short" /></div> : data && current ? <>
            <div className="hero-main"><div className="hero-temperature"><strong>{formatTemperature(current.temperature_2m, unit)}</strong><span>{getWeatherLabel(current.weather_code)}</span><small>Feels like {formatTemperature(current.apparent_temperature, unit)}</small></div><div className="hero-visual"><div className="hero-sun-halo" /><WeatherIcon code={current.weather_code} size={94} /></div></div>
            <div className="hero-bottom"><div className="hero-date">{formatDate(current.time.slice(0, 10), { weekday: 'long', month: 'long', day: 'numeric' })}<span>Local time · {new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit', timeZone: data.weather.timezone }).format(new Date())}</span></div><div className="hero-range"><span><i className="range-dot high" />High <b>{formatTemperature(today?.max ?? 0, unit)}</b></span><span><i className="range-dot low" />Low <b>{formatTemperature(today?.min ?? 0, unit)}</b></span></div><div className="sun-summary"><div><Sunrise size={16} /><span>{today?.sunrise ? new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(today.sunrise)) : '—'}</span></div><span className="sun-divider" /><div><Sunset size={16} /><span>{today?.sunset ? new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(today.sunset)) : '—'}</span></div></div></div>
          </> : <div className="hero-loading">Weather data is unavailable. Check your connection and try again.</div>}
          {refreshing && <span className="refresh-indicator">Updating forecast…</span>}
        </article>
        <WeeklyForecast days={days} selectedDate={activeDate} onSelect={setSelectedDate} unit={unit} />
      </section>
      <MetricTabs selected={activeMetric} onSelect={setActiveMetric} />
      <section className="content-grid" aria-label="Hourly weather and monthly calendar">
        <HourlyForecast hours={hours} unit={unit} dateLabel={activeDate ? formatDate(activeDate) : 'Today'} />
        <WeatherCalendar days={days} selectedDate={activeDate} onSelect={setSelectedDate} unit={unit} />
      </section>
      <WeatherDetails hour={mainHour} day={selectedDay} air={data?.airQuality ?? null} unit={unit} activeMetric={activeMetric} />
      <footer className="app-footer"><span><span className="footer-mark"><CloudSun size={17} /></span> Weatherly</span><span>Forecasts from Open-Meteo <i>·</i> Made for clearer days</span><span className="footer-update">{data ? `Updated ${new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date())}` : 'Waiting for forecast'}</span></footer>
    </main>
  </div>
}

import { Activity, Droplets, Eye, Gauge, LayoutGrid, Wind, Sun, CloudRain } from 'lucide-react'
import type { WeatherMetric } from '../types/weather'

const tabs: Array<{ id: WeatherMetric; label: string; Icon: typeof LayoutGrid }> = [
  { id: 'overview', label: 'Overview', Icon: LayoutGrid },
  { id: 'precipitation', label: 'Precipitation', Icon: CloudRain },
  { id: 'wind', label: 'Wind', Icon: Wind },
  { id: 'air', label: 'Air quality', Icon: Activity },
  { id: 'humidity', label: 'Humidity', Icon: Droplets },
  { id: 'pressure', label: 'Pressure', Icon: Gauge },
  { id: 'uv', label: 'UV index', Icon: Sun },
  { id: 'visibility', label: 'Visibility', Icon: Eye },
]

interface MetricTabsProps { selected: WeatherMetric; onSelect: (metric: WeatherMetric) => void }
export function MetricTabs({ selected, onSelect }: MetricTabsProps) {
  return <nav className="metric-tabs" aria-label="Weather information"><div className="metric-tabs-inner">{tabs.map(({ id, label, Icon }) => <button key={id} onClick={() => onSelect(id)} className={`metric-tab ${selected === id ? 'active' : ''}`} aria-current={selected === id ? 'page' : undefined}><Icon size={16} strokeWidth={1.8} /><span>{label}</span></button>)}</div></nav>
}

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatTemperature, getWeatherLabel } from '../utils/weather'
import type { HourForecast, TemperatureUnit } from '../types/weather'

interface ChartPoint extends HourForecast { label: string; chartTemp: number }
interface HourlyTemperatureChartProps { points: ChartPoint[]; unit: TemperatureUnit; ticks: string[] }

export default function HourlyTemperatureChart({ points, unit, ticks }: HourlyTemperatureChartProps) {
  return <ResponsiveContainer width="100%" height="100%"><AreaChart data={points} margin={{ top: 12, right: 7, left: 0, bottom: 0 }}><defs><linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6c7cf3" stopOpacity={0.2} /><stop offset="100%" stopColor="#6c7cf3" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} strokeDasharray="3 6" stroke="var(--line)" /><XAxis dataKey="label" ticks={ticks} axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} dy={8} /><YAxis hide domain={['dataMin - 4', 'dataMax + 4']} /><Tooltip content={({ active, payload }) => active && payload?.length ? <div className="chart-tooltip"><span>{payload[0].payload.label}</span><strong>{formatTemperature(payload[0].payload.temperature, unit)}</strong><small>{getWeatherLabel(payload[0].payload.weatherCode)}</small></div> : null} /><Area type="monotone" dataKey="chartTemp" stroke="#6c7cf3" strokeWidth={2.5} fill="url(#tempFill)" activeDot={{ r: 5, fill: '#6c7cf3', stroke: 'var(--panel)', strokeWidth: 3 }} /></AreaChart></ResponsiveContainer>
}

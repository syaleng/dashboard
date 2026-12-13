import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun } from 'lucide-react'
import { getWeatherMood } from '../utils/weather'

interface WeatherIconProps { code: number; size?: number; className?: string }

export function WeatherIcon({ code, size = 24, className = '' }: WeatherIconProps) {
  const mood = getWeatherMood(code)
  const Icon = mood === 'sun' ? Sun : mood === 'cloud' ? Cloud : mood === 'fog' ? CloudFog : mood === 'snow' ? CloudSnow : mood === 'storm' ? CloudLightning : code <= 57 ? CloudDrizzle : CloudRain
  return <Icon aria-hidden="true" className={`weather-icon mood-${mood} ${className}`} size={size} strokeWidth={1.8} />
}

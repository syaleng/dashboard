import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchWeatherBundle } from '../services/weatherApi'
import type { Location, WeatherBundle } from '../types/weather'

interface FetchState { key: string; request: number; bundle?: WeatherBundle; error?: string }

export function useWeather(location: Location) {
  const [result, setResult] = useState<FetchState | null>(null)
  const [request, setRequest] = useState(0)
  const lastSuccess = useRef<{ key: string; bundle: WeatherBundle } | null>(null)
  const { latitude, longitude } = location
  const key = `${latitude},${longitude}`

  const refresh = useCallback(() => setRequest((value) => value + 1), [])

  useEffect(() => {
    let active = true
    fetchWeatherBundle({ latitude, longitude })
      .then((bundle) => {
        if (active) {
          lastSuccess.current = { key, bundle }
          setResult({ key, request, bundle })
        }
      })
      .catch((reason: unknown) => {
        if (active) setResult({
          key, request,
          bundle: lastSuccess.current?.key === key ? lastSuccess.current.bundle : undefined,
          error: reason instanceof Error ? reason.message : 'Weather could not be loaded. Please try again.',
        })
      })
    return () => { active = false }
  }, [key, latitude, longitude, request])

  const currentResult = result?.key === key ? result : null
  const data = currentResult?.bundle ?? null
  const pending = currentResult?.request !== request
  const loading = pending && data === null
  const refreshing = pending && data !== null
  const error = pending ? null : currentResult?.error ?? null

  return { data, loading, refreshing, error, refresh }
}

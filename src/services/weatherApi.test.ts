import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchWeather, searchLocations } from './weatherApi'

afterEach(() => vi.unstubAllGlobals())

describe('Open-Meteo services', () => {
  it('requests weather by coordinates using the live forecast endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ latitude: 34.5 }) })
    vi.stubGlobal('fetch', fetchMock)
    await fetchWeather({ latitude: 34.5, longitude: 69.1 })
    const requested = new URL(fetchMock.mock.calls[0][0] as string)
    expect(requested.origin + requested.pathname).toBe('https://api.open-meteo.com/v1/forecast')
    expect(requested.searchParams.get('latitude')).toBe('34.5')
    expect(requested.searchParams.get('forecast_days')).toBe('16')
  })

  it('maps geocoding results and skips short queries', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ results: [{ id: 1, name: 'Kabul', country: 'Afghanistan', latitude: 34.5, longitude: 69.1 }] }) })
    vi.stubGlobal('fetch', fetchMock)
    expect(await searchLocations(' K ')).toEqual([])
    expect(fetchMock).not.toHaveBeenCalled()
    await expect(searchLocations('Kabul')).resolves.toEqual([{ id: '1', name: 'Kabul', country: 'Afghanistan', latitude: 34.5, longitude: 69.1, timezone: 'auto' }])
  })

  it('reports API failures with a useful error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }))
    await expect(fetchWeather({ latitude: 1, longitude: 2 })).rejects.toThrow('Weather service returned 503')
  })
})

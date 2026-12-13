import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Header } from './Header'
import type { Location } from '../types/weather'

const kabul: Location = { id: '1', name: 'Kabul', country: 'Afghanistan', latitude: 34.5, longitude: 69.1, timezone: 'Asia/Kabul' }

describe('Header city search', () => {
  it('shows geocoding results and selects a city', async () => {
    const onSelectLocation = vi.fn()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ results: [{ id: 2, name: 'Paris', country: 'France', latitude: 48.8, longitude: 2.3 }] }) }))
    render(<Header location={kabul} onSelectLocation={onSelectLocation} onRefresh={vi.fn()} refreshing={false} unit="C" onUnitChange={vi.fn()} dark={false} onThemeToggle={vi.fn()} favorites={[]} onFavoriteToggle={vi.fn()} />)
    const search = screen.getByRole('textbox', { name: /search city/i })
    fireEvent.focus(search)
    fireEvent.change(search, { target: { value: 'Paris' } })
    await waitFor(() => expect(screen.getByRole('option')).toHaveTextContent('Paris'), { timeout: 1500 })
    fireEvent.click(screen.getByRole('option'))
    expect(onSelectLocation).toHaveBeenCalledWith(expect.objectContaining({ name: 'Paris', country: 'France' }))
  })
})

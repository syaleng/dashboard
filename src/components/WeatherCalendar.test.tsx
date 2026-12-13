import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { WeatherCalendar } from './WeatherCalendar'

describe('WeatherCalendar', () => {
  it('renders safely before a forecast date has been selected', () => {
    render(<WeatherCalendar days={[]} selectedDate="" onSelect={vi.fn()} unit="C" />)
    expect(screen.getByRole('heading', { name: 'Weather calendar' })).toBeInTheDocument()
    expect(screen.getByText('Forecast unavailable for this date')).toBeInTheDocument()
  })
})

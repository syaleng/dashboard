import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, CloudSun, Heart, MapPin, Moon, RefreshCw, Search, Sun, X } from 'lucide-react'
import { searchLocations } from '../services/weatherApi'
import type { Location, TemperatureUnit } from '../types/weather'

interface HeaderProps {
  location: Location
  onSelectLocation: (location: Location) => void
  onRefresh: () => void
  refreshing: boolean
  unit: TemperatureUnit
  onUnitChange: (unit: TemperatureUnit) => void
  dark: boolean
  onThemeToggle: () => void
  favorites: Location[]
  onFavoriteToggle: (location: Location) => void
}

export function Header({ location, onSelectLocation, onRefresh, refreshing, unit, onUnitChange, dark, onThemeToggle, favorites, onFavoriteToggle }: HeaderProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Location[]>([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState('')
  const [open, setOpen] = useState(false)
  const [favoriteOpen, setFavoriteOpen] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const favorite = favorites.some((item) => item.id === location.id)

  useEffect(() => {
    if (query.trim().length < 2) return
    let active = true
    const timer = window.setTimeout(() => {
      setSearching(true); setSearchError('')
      searchLocations(query)
        .then((items) => { if (active) setResults(items) })
        .catch(() => { if (active) setSearchError('Search is unavailable right now.') })
        .finally(() => { if (active) setSearching(false) })
    }, 300)
    return () => { active = false; window.clearTimeout(timer) }
  }, [query])

  useEffect(() => {
    const close = (event: MouseEvent) => { if (!container.current?.contains(event.target as Node)) { setOpen(false); setFavoriteOpen(false) } }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInput.current?.focus()
      }
    }
    document.addEventListener('keydown', handleShortcut)
    return () => document.removeEventListener('keydown', handleShortcut)
  }, [])

  const select = (item: Location) => { onSelectLocation(item); setQuery(''); setResults([]); setOpen(false) }
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Weatherly home"><span className="brand-mark"><CloudSun size={23} /></span><span>weatherly<span className="brand-period">.</span></span></a>
      <div className="header-center" ref={container}>
        <div className={`search-box ${open ? 'search-active' : ''}`}>
          <Search size={18} aria-hidden="true" />
          <input ref={searchInput} aria-label="Search city" placeholder="Search city or location..." value={query} onFocus={() => setOpen(true)} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') { setQuery(''); setOpen(false) } if (event.key === 'Enter' && results[0]) select(results[0]) }} />
          {query && <button className="icon-button search-clear" aria-label="Clear search" onClick={() => { setQuery(''); setResults([]) }}><X size={15} /></button>}
          <kbd>⌘ K</kbd>
        </div>
        {open && query.length >= 2 && <div className="search-results" role="listbox" aria-label="City search results">
          {searching && <div className="search-message">Finding places…</div>}
          {!searching && searchError && <div className="search-message">{searchError}</div>}
          {!searching && !searchError && results.length === 0 && <div className="search-message">No places found. Try another city.</div>}
          {results.map((item) => <button key={item.id} className="search-result" role="option" aria-selected="false" onClick={() => select(item)}><MapPin size={17} /><span><strong>{item.name}</strong><small>{[item.admin1, item.country].filter(Boolean).join(', ')}</small></span></button>)}
        </div>}
      </div>
      <div className="header-actions">
        <div className="favorite-wrap">
          <button className={`header-action ${favorite ? 'is-favorite' : ''}`} aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'} title={favorite ? 'Remove from favorites' : 'Save location'} onClick={() => onFavoriteToggle(location)}><Heart size={18} fill={favorite ? 'currentColor' : 'none'} /><span className="action-label">Save</span></button>
          <button className="icon-button favorite-chevron" aria-label="Show favorite locations" onClick={() => setFavoriteOpen((value) => !value)}><ChevronDown size={14} /></button>
          {favoriteOpen && <div className="favorites-menu"><strong className="menu-heading">Saved places</strong>{favorites.length ? favorites.map((item) => <button className="favorite-item" key={item.id} onClick={() => { select(item); setFavoriteOpen(false) }}><MapPin size={16} /><span>{item.name}<small>{item.country}</small></span>{item.id === location.id && <Check size={15} />}</button>) : <p className="empty-favorites">Save a location to find it here.</p>}</div>}
        </div>
        <button className="header-action refresh-button" onClick={onRefresh} disabled={refreshing} aria-label="Refresh weather" title="Refresh weather"><RefreshCw size={17} className={refreshing ? 'spin' : ''} /><span className="action-label">Refresh</span></button>
        <div className="unit-switch" role="group" aria-label="Temperature units"><button className={unit === 'C' ? 'unit-selected' : ''} onClick={() => onUnitChange('C')} aria-pressed={unit === 'C'}>°C</button><button className={unit === 'F' ? 'unit-selected' : ''} onClick={() => onUnitChange('F')} aria-pressed={unit === 'F'}>°F</button></div>
        <button className="theme-toggle icon-button" onClick={onThemeToggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
      </div>
    </header>
  )
}

# Weatherly

Weatherly is a responsive weather dashboard built around live forecasts from Open-Meteo. It pairs a calm, card-based interface with practical hourly, daily, and calendar views. Kabul is the initial location; search for another city or save places you check often.

## Features

- Current conditions with temperature, feels-like temperature, daily high and low, sunrise, and sunset.
- City search backed by Open-Meteo Geocoding, with debounced suggestions.
- 16-day daily forecast, hourly temperature chart, and selectable monthly calendar. Dates outside the available forecast period show **Forecast unavailable** and never receive invented values.
- Weather information views for precipitation, wind, air quality, humidity, pressure, UV, and visibility.
- Air quality from Open-Meteo Air Quality, including US AQI and PM2.5 when available.
- Celsius/Fahrenheit display, light/dark themes, saved locations, and manual refresh.
- Responsive layout for desktop, tablet, and mobile.

## Stack

React 18, TypeScript (strict mode), Vite, Tailwind CSS, Recharts, Lucide React, Open-Meteo Forecast, Geocoding and Air Quality APIs, Vitest, React Testing Library, ESLint, and GitHub Actions.

## Project structure

```text
src/
  components/       Dashboard sections and reusable weather visuals
  hooks/            Weather data lifecycle
  services/         Open-Meteo API requests
  test/             Vitest setup
  types/            API and view model types
  utils/            Forecast mapping, labels, dates, and unit conversion
  App.tsx           Dashboard composition and persisted UI state
  styles.css        Design tokens, themes, and responsive layout
.github/workflows/ci.yml
```

## Getting started

Requires Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Vite prints the local development URL after the server starts. Weather and search requests go directly from the browser to the public Open-Meteo APIs; no API key or backend is required.

## Development commands

```bash
npm run lint      # ESLint
npm run test      # Vitest suite
npm run build     # TypeScript project checks and production bundle
npm run preview   # Serve the production bundle locally
```

## APIs

- Forecast: `https://api.open-meteo.com/v1/forecast`
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Air quality: `https://air-quality-api.open-meteo.com/v1/air-quality`

The forecast request uses automatic location time zones and requests up to 16 forecast days. Air-quality data is optional: if that service is unavailable, the dashboard leaves those readings unavailable while keeping the weather forecast usable.

## Continuous integration

`.github/workflows/ci.yml` runs for pushes to `main` and pull requests targeting `main`. It checks out the repository, configures Node.js 22 with npm caching, installs exactly from `package-lock.json` using `npm ci`, then runs lint, tests, and the production build. It does not deploy the application.

# Country Explorer

A React app that displays a list of countries with their flags and lets users search by country name.

## Features

- Shows all countries with their flag image
- Live search by country name (case-insensitive)
- Country data loaded from a local JSON file
- Flag images served from [flagcdn.com](https://flagcdn.com)

## Tech Stack

- React
- Vite
- JavaScript (ES6+)

## Data

Each country in `public/countrys.json` has this shape:

```json
{
  "name": "Afghanistan",
  "code": "AF",
  "capital": "Kabul",
  "region": "Asia",
  "population": 38928346,
  "currency": "AFN",
  "flag": "https://flagcdn.com/w320/af.png"
}
```

## Getting Started

```bash
git clone https://github.com/hridoy-hossen003/Country-Explorar.git
cd Country-Explorar
npm install
npm run dev
```

## Project Structure

```
public/
  countrys.json
src/
  Countrys.jsx   # fetches data, handles search
  Country.jsx    # single country card
```

## Author

Hridoy Hossen

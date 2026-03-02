# MealHub (Meals App)

A React + Vite meals app powered by [TheMealDB](https://www.themealdb.com/). Browse meals by category, search instantly, open a full recipe page, and save your favorites.

## Features

- **Hero carousel**: sliding featured meals (clickable → opens recipe)
- **Category browsing**: switch categories (Seafood, Chicken, Beef, Vegetarian, Dessert)
- **Search**: debounced search with a dropdown results panel (clickable → opens recipe)
- **Recipe page**: ingredients + instructions + **YouTube link** (when available)
- **Favorites**: save/remove meals from cards and recipe page (persisted in `localStorage`)

## Routes

- **Home**: `/`
- **Recipe**: `/recipe/:id`
- **Favorites**: `/favorites`

## Tech Stack

- **React** + **Vite**
- **React Router**
- **Tailwind CSS**
- **Axios**

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL shown in your terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Notes

- Favorites are stored in the browser under `localStorage` key: `mealhub:favorites`.

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"

const FavoritesContext = createContext(null)

const STORAGE_KEY = "mealhub:favorites"

function safeParse(json, fallback) {
  try {
    const parsed = JSON.parse(json)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    if (typeof window === "undefined") return []
    return safeParse(window.localStorage.getItem(STORAGE_KEY), [])
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const isFavorite = (idMeal) => favorites.some((m) => m.idMeal === idMeal)

  const addFavorite = (meal) => {
    if (!meal?.idMeal) return
    setFavorites((prev) => {
      if (prev.some((m) => m.idMeal === meal.idMeal)) return prev
      return [meal, ...prev]
    })
  }

  const removeFavorite = (idMeal) => {
    setFavorites((prev) => prev.filter((m) => m.idMeal !== idMeal))
  }

  const toggleFavorite = (meal) => {
    if (!meal?.idMeal) return
    setFavorites((prev) => {
      const exists = prev.some((m) => m.idMeal === meal.idMeal)
      if (exists) return prev.filter((m) => m.idMeal !== meal.idMeal)
      return [meal, ...prev]
    })
  }

  const value = useMemo(
    () => ({
      favorites,
      isFavorite,
      addFavorite,
      removeFavorite,
      toggleFavorite,
    }),
    [favorites]
  )

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext)
  if (!ctx) {
    throw new Error("useFavorites must be used inside FavoritesProvider")
  }
  return ctx
}


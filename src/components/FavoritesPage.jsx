import React from "react"
import { Link } from "react-router-dom"
import { useFavorites } from "../context/FavoritesContext"

const FavoritesPage = () => {
  const { favorites, removeFavorite } = useFavorites()

  return (
    <section className="relative bg-slate-950 py-14 md:py-18">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.16),transparent_55%),radial-gradient(circle_at_bottom,rgba(15,23,42,0.9),rgba(15,23,42,1))]" />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 text-center md:mb-10 md:flex-row md:text-left">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-50">
              Favorites
            </h1>
            <p className="mt-1 max-w-xl text-sm md:text-base text-slate-300/85">
              Your saved meals live here. You can remove them anytime.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {favorites.length} saved
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-10 text-center shadow-[0_18px_45px_rgba(0,0,0,0.7)]">
            <p className="text-sm text-slate-200">
              No favorites yet. Add some meals from the list.
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex items-center rounded-full bg-emerald-500 px-5 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-emerald-500/40 hover:bg-emerald-400"
            >
              Browse meals
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {favorites.map((meal) => (
              <Link
                to={`/recipe/${meal.idMeal}`}
                key={meal.idMeal}
                className="group"
              >
                <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/70 shadow-[0_18px_45px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
                  <div className="relative overflow-hidden">
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        removeFavorite(meal.idMeal)
                      }}
                      className="absolute right-3 top-3 inline-flex items-center justify-center rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold text-slate-100 backdrop-blur hover:bg-black/75"
                      aria-label="Remove from favorites"
                      title="Remove"
                    >
                      ♥
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <h3 className="text-sm font-semibold leading-snug text-slate-50 line-clamp-2">
                      {meal.strMeal}
                    </h3>
                    <p className="text-[11px] text-slate-400 line-clamp-1">
                      {(meal.strCategory || "Meal") + " • " + (meal.strArea || "Unknown")}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default FavoritesPage


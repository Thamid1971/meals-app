import React from "react"
import useFetch from "../hooks/useFetch"
import { Link } from "react-router-dom"
import { useFavorites } from "../context/FavoritesContext"

const MealCard = ({ category = "Seafood" }) => {
  const { isFavorite, toggleFavorite } = useFavorites()

  const { data, err } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  )

  if (err) {
    return (
      <section className="bg-slate-950 py-12">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="inline-flex rounded-full bg-red-500/10 px-4 py-1 text-sm font-medium text-red-300 ring-1 ring-red-500/30">
            Failed to load meals: {err}
          </p>
        </div>
      </section>
    )
  }

  if (!data) {
    return (
      <section className="bg-slate-950 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center text-slate-200">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent" />
            <p className="text-sm text-slate-300">
              Fetching today&apos;s {category.toLowerCase()} inspirations...
            </p>
        </div>
      </section>
    )
  }

  return (
    <section id="meals" className="bg-slate-950 py-14 md:py-18">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 text-center md:mb-10 md:flex-row md:text-left">
          <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-50">
                {category} Meals
              </h2>
              <p className="mt-1 text-sm md:text-base text-slate-300/85 max-w-xl">
                Explore a curated selection of {category.toLowerCase()} dishes.
                Click any card to see full ingredients and step‑by‑step
                instructions.
              </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {data.length} recipes found
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {data.map((meal) => (
            <Link
              to={`recipe/${meal.idMeal}`}
              key={meal.idMeal}
              className="group"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/70 shadow-[0_18px_45px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
                <div className="relative overflow-hidden">
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-100 shadow-md shadow-black/50 backdrop-blur">
                    {category}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      toggleFavorite({
                        idMeal: meal.idMeal,
                        strMeal: meal.strMeal,
                        strMealThumb: meal.strMealThumb,
                        strCategory: category,
                      })
                    }}
                    className={`absolute right-3 top-3 inline-flex items-center justify-center rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur transition-colors ${
                      isFavorite(meal.idMeal)
                        ? "bg-emerald-500/90 text-slate-950"
                        : "bg-black/60 text-slate-100 hover:bg-black/75"
                    }`}
                    aria-label={
                      isFavorite(meal.idMeal)
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    title={
                      isFavorite(meal.idMeal)
                        ? "Saved"
                        : "Save to favorites"
                    }
                  >
                    ♥
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <h3 className="text-sm font-semibold leading-snug text-slate-50 line-clamp-2">
                    {meal.strMeal}
                  </h3>

                  <div className="mt-auto flex items-center justify-between text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1 w-1 rounded-full bg-emerald-400" />
                      Quick view
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-300 group-hover:translate-x-0.5 transition-transform">
                      View recipe
                      <span>→</span>
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MealCard
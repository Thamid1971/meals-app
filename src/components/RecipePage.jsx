import React from "react"
import { useParams } from "react-router-dom"
import useFetch from "../hooks/useFetch"
import { useFavorites } from "../context/FavoritesContext"

const RecipePage = () => {
  const { id } = useParams()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { data, err } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  )

  if (err) {
    return (
      <section className="bg-slate-950 py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="inline-flex rounded-full bg-red-500/10 px-4 py-1 text-sm font-medium text-red-300 ring-1 ring-red-500/30">
            Error loading recipe: {err.message}
          </p>
        </div>
      </section>
    )
  }

  if (!data) {
    return (
      <section className="bg-slate-950 py-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-6 text-center text-slate-200">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent" />
          <p className="text-sm text-slate-300">
            Loading recipe details for you...
          </p>
        </div>
      </section>
    )
  }

  const recipe = Array.isArray(data) && data.length > 0 ? data[0] : null
  if (!recipe) {
    return (
      <section className="bg-slate-950 py-16">
        <div className="mx-auto max-w-3xl px-6 text-center text-slate-200">
          <p className="text-sm text-slate-300">Recipe not found.</p>
        </div>
      </section>
    )
  }

  const ingredients = Array.from({ length: 20 }, (_, i) => i + 1)
    .map((num) => {
      const ingredient = recipe[`strIngredient${num}`]
      const measure = recipe[`strMeasure${num}`]
      if (ingredient && ingredient.trim() !== "") {
        return (
          <li
            key={num}
            className="flex items-baseline justify-between gap-2 border-b border-slate-800/70 py-1.5 text-sm text-slate-100/95 last:border-0"
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {ingredient}
            </span>
            <span className="text-xs text-slate-300">{measure}</span>
          </li>
        )
      }
      return null
    })
    .filter(Boolean)

  return (
    <section className="relative bg-slate-950 py-14 md:py-18">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.18),transparent_55%),radial-gradient(circle_at_bottom,rgba(15,23,42,0.9),rgba(15,23,42,1))]" />
      <div className="relative mx-auto max-w-5xl px-4 md:px-6 lg:px-8">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-300 ring-1 ring-emerald-500/30">
            Recipe details
          </span>
          <h1 className="max-w-3xl text-2xl md:text-4xl font-bold tracking-tight text-slate-50">
            {recipe.strMeal}
          </h1>
          <p className="text-xs md:text-sm text-slate-300/85">
            Category: <span className="font-medium">{recipe.strCategory}</span>{" "}
            • Origin: <span className="font-medium">{recipe.strArea}</span>
          </p>
          <button
            type="button"
            onClick={() =>
              toggleFavorite({
                idMeal: recipe.idMeal,
                strMeal: recipe.strMeal,
                strMealThumb: recipe.strMealThumb,
                strCategory: recipe.strCategory,
                strArea: recipe.strArea,
              })
            }
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold shadow-md transition-transform duration-200 hover:scale-[1.03] ${
              isFavorite(recipe.idMeal)
                ? "bg-emerald-500/90 text-slate-950 shadow-emerald-500/40"
                : "bg-slate-900/70 text-slate-100 shadow-black/40 ring-1 ring-slate-700/70 hover:ring-emerald-400/40"
            }`}
          >
            <span className="text-sm">♥</span>
            {isFavorite(recipe.idMeal) ? "Saved" : "Add to favorites"}
          </button>
          {recipe.strYoutube && (
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-red-500/90 px-4 py-1.5 text-xs font-semibold text-slate-50 shadow-md shadow-red-500/40 transition-transform duration-200 hover:scale-[1.03] hover:bg-red-400"
            >
              <span className="text-sm">▶</span>
              Watch on YouTube
            </a>
          )}
        </div>

        <div className="flex flex-col gap-8 md:flex-row">
          <div className="md:w-1/2">
            <div className="overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/80 shadow-[0_24px_60px_rgba(0,0,0,0.9)]">
              <div className="relative">
                <img
                  src={recipe.strMealThumb}
                  alt={recipe.strMeal}
                  className="h-72 w-full object-cover md:h-80"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-100 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {recipe.strCategory} • {recipe.strArea}
                </div>
              </div>

            </div>
          </div>

          <div className="md:w-1/2 space-y-6">
            <div>
              <h2 className="mb-2 text-lg font-semibold text-slate-50">
                Ingredients
              </h2>
              <ul className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.7)]">
                {ingredients}
              </ul>
            </div>

            <div>
              <h2 className="mb-2 text-lg font-semibold text-slate-50">
                Instructions
              </h2>
              <div className="max-h-[320px] overflow-y-auto rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 text-sm leading-relaxed text-slate-200 shadow-[0_18px_45px_rgba(0,0,0,0.7)]">
                <p className="whitespace-pre-line">
                  {recipe.strInstructions}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RecipePage
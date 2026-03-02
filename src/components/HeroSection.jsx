import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import useFetch from "../hooks/useFetch"

const HeroSection = ({ category, categories = [], onCategoryChange }) => {
  const { data, err } = useFetch(
    "https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood"
  )

  const [meals, setMeals] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (!data || data.length === 0) return

    const visibleMeals = data
      .filter((meal) => meal?.strMealThumb && meal?.idMeal)
      .slice(0, 6)

    setMeals(visibleMeals)
    setCurrentIndex(0)
  }, [data])

  useEffect(() => {
    if (!meals.length) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % meals.length)
    }, 4500)

    return () => clearInterval(interval)
  }, [meals])

  if (err) {
    return (
      <section className="w-full h-[70vh] flex items-center justify-center bg-slate-900 text-slate-100">
        <p className="text-lg">Error loading meals...</p>
      </section>
    )
  }

  return (
    <>
    <section className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden bg-slate-950">
      {/* background gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-black via-slate-900/80 to-emerald-900/60" />

      {/* sliding images */}
      {meals.length > 0 && (
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="flex h-full w-full transition-transform duration-1400 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {meals.map((meal, idx) => (
              <Link
                to={`/recipe/${meal.idMeal}`}
                key={meal.idMeal ?? idx}
                className="relative h-full w-full shrink-0"
              >
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="h-full w-full object-cover"
                />
                {/* subtle vignette per slide */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 md:px-10 lg:px-14">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-300 backdrop-blur">
            Fresh & Easy Recipes
          </span>

          <div className="space-y-4 md:space-y-6 max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-50 drop-shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
              Discover seafood meals that
              <span className="text-emerald-300"> inspire every bite.</span>
            </h1>

            <p className="max-w-xl text-base md:text-lg text-slate-200/80">
              Browse hand‑picked seafood dishes from around the world. Find
              your next favorite dinner in just a few clicks.
            </p>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <a
              href="#meals"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-emerald-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition-transform duration-300 hover:scale-[1.03] hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span className="absolute inset-0 bg-linear-to-r from-emerald-400 via-emerald-300 to-emerald-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative flex items-center gap-2">
                Explore meals
                <span className="inline-block translate-y-px transition-transform duration-300 group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs md:text-sm text-slate-300/80">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-emerald-500/20 border border-emerald-300/40 grid place-items-center text-emerald-200 text-xs font-semibold">
                4.8
              </div>
              <div>
                <p className="font-semibold text-slate-100">Loved by foodies</p>
                <p className="text-slate-300/75">10k+ happy home cooks</p>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-600/60 hidden md:block" />

            <ul className="flex flex-wrap gap-4 text-slate-300/80">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Under 30 min recipes
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Curated by category
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Free & open API
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    {categories.length > 0 && (
      <section className="border-b border-slate-800 bg-slate-950/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-4 md:px-6 lg:px-8">
          <p className="mr-2 text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
            Categories
          </p>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = cat === category
              return (
                <button
                  key={cat}
                  onClick={() => onCategoryChange && onCategoryChange(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/40"
                      : "border border-slate-700/80 bg-slate-900/60 text-slate-200 hover:border-emerald-400/70 hover:text-emerald-200"
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>
      </section>
    )}
    </>
  )
}

export default HeroSection
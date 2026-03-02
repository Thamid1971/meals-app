import React, { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { useDebounce } from "use-debounce"
import useFetch from "../hooks/useFetch"

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [debounced] = useDebounce(searchTerm, 500)

  const url = useMemo(() => {
    const q = debounced.trim()
    if (!q) return null
    return `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
      q
    )}`
  }, [debounced])

  const { data, err } = useFetch(url)

  useEffect(() => {
    if (err) {
      // keep your errors in console for debugging
      console.error("Search error:", err)
    }
  }, [err])

  const results = Array.isArray(data) ? data : []
  const hasQuery = debounced.trim().length > 0
  const showDropdown = isOpen && hasQuery

  return (
    <>
      {/* desktop search bar */}
      <div className="relative hidden flex-1 max-w-xs md:flex">
        <div className="flex w-full items-center rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-sm text-slate-200 shadow-sm shadow-black/40 backdrop-blur">
          <span className="mr-2 text-xs text-slate-400">🔍</span>
          <input
            type="text"
            placeholder="Search meals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsOpen(true)}
            onBlur={() => setIsOpen(false)}
            className="w-full border-none bg-transparent text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          {searchTerm.length > 0 && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setSearchTerm("")}
              className="ml-2 grid h-6 w-6 place-items-center rounded-full border border-slate-700/80 bg-slate-950/40 text-[10px] text-slate-300 hover:text-slate-100"
              aria-label="Clear search"
              title="Clear"
            >
              ✕
            </button>
          )}
        </div>

        {showDropdown && (
          <div
            className="absolute right-0 top-11 z-40 w-80 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/95 shadow-xl shadow-black/60 backdrop-blur"
            onMouseDown={(e) => e.preventDefault()}
          >
            <div className="flex items-center justify-between px-3 py-2">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                Results
              </p>
              <p className="text-[10px] text-slate-500">
                {results.length > 0 ? `${results.length} found` : "No results"}
              </p>
            </div>

            <div className="max-h-72 overflow-y-auto p-2 pt-0">
              {results.length === 0 ? (
                <div className="rounded-xl border border-slate-800/70 bg-slate-900/40 px-3 py-2 text-[11px] text-slate-300">
                  No meals match{" "}
                  <span className="font-medium text-slate-100">
                    “{debounced.trim()}”
                  </span>
                  .
                </div>
              ) : (
                <div className="space-y-1">
                  {results.map((meal) => (
                    <Link
                      key={meal.idMeal}
                      to={`/recipe/${meal.idMeal}`}
                      onClick={() => {
                        setSearchTerm("")
                        setIsOpen(false)
                      }}
                      className="flex items-center gap-2 rounded-xl px-2 py-2 text-[11px] text-slate-100 hover:bg-slate-800/80"
                    >
                      <img
                        src={meal.strMealThumb}
                        alt={meal.strMeal}
                        className="h-8 w-8 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="line-clamp-1 font-medium">
                          {meal.strMeal}
                        </p>
                        <p className="line-clamp-1 text-[10px] text-slate-400">
                          {meal.strCategory || "Meal"} •{" "}
                          {meal.strArea || "Unknown"}
                        </p>
                      </div>
                      <span className="ml-auto text-slate-400">→</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default SearchBar


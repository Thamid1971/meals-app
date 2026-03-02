import React, { useState } from "react"
import Logo from "../assets/logo.png"
import { Link } from "react-router-dom"
import SearchBar from "./SearchBar"

const Navbar = ({ categories = [], selectedCategory, onCategoryChange }) => {
  const [showCategoryMenu, setShowCategoryMenu] = useState(false)

  const handleSelect = (cat) => {
    if (onCategoryChange) {
      onCategoryChange(cat)
    }
    setShowCategoryMenu(false)
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.location.reload()}
        >
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-emerald-500/20 ring-1 ring-emerald-400/40 shadow-lg shadow-emerald-500/25">
            <img
              src={Logo}
              alt="MealHub logo"
              className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-semibold tracking-tight text-slate-50">
              MealHub
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-300/80">
              Discover meals
            </span>
          </div>
        </Link>

        {/* Nav links */}
        <div className="hidden items-center gap-6 text-sm font-medium text-slate-200/80 md:flex">
          <button className="relative text-slate-100 transition-colors hover:text-emerald-300">
            Discover
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-emerald-400 transition-all duration-300 group-hover:w-full" />
          </button>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowCategoryMenu((prev) => !prev)}
              className="inline-flex items-center gap-1 text-slate-300/90 transition-colors hover:text-emerald-200"
            >
              Categories
              <span className="text-[9px]">{showCategoryMenu ? "▲" : "▼"}</span>
            </button>
            {showCategoryMenu && categories.length > 0 && (
              <div className="absolute right-0 mt-2 w-40 rounded-2xl border border-slate-700/80 bg-slate-900/95 p-1 shadow-xl shadow-black/50">
                {categories.map((cat) => {
                  const isActive = cat === selectedCategory
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleSelect(cat)}
                      className={`block w-full rounded-xl px-3 py-1.5 text-left text-xs ${
                        isActive
                          ? "bg-emerald-500 text-slate-950"
                          : "text-slate-200 hover:bg-slate-800/80"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
          <Link
            to="/favorites"
            className="text-slate-300/80 transition-colors hover:text-emerald-200"
          >
            Favorites
          </Link>
        </div>

        {/* Search */}
        <div className="flex flex-1 items-center justify-end gap-3">
          <SearchBar />

          {/* mobile search icon */}
          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/70 text-sm text-slate-200 shadow-sm shadow-black/40 md:hidden">
            🔍
          </button>

          {/* CTA removed as requested */}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
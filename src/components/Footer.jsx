import React from "react"

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-slate-400 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} <span className="font-semibold text-slate-200">MealHub</span>. Built with{" "}
          <span className="text-emerald-300">React</span> &amp; the MealDB API.
        </p>
        <div className="flex justify-center gap-4 md:justify-end">
          <button className="text-[11px] text-slate-400 transition-colors hover:text-emerald-300">
            Privacy
          </button>
          <button className="text-[11px] text-slate-400 transition-colors hover:text-emerald-300">
            Terms
          </button>
          <button className="text-[11px] text-slate-400 transition-colors hover:text-emerald-300">
            GitHub
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
import React, { useState } from "react"
import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import MealCard from "./components/MealCard"
import Footer from "./components/Footer"

const App = () => {
  const CATEGORIES = ["Seafood", "Chicken", "Beef", "Vegetarian", "Dessert"]
  const [selectedCategory, setSelectedCategory] = useState("Seafood")

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Navbar
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <HeroSection
        category={selectedCategory}
        categories={CATEGORIES}
        onCategoryChange={setSelectedCategory}
      />
      <MealCard category={selectedCategory} />
      <Footer />
    </div>
  )
}

export default App
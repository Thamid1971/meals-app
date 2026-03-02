import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.jsx"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import RecipePage from "./components/RecipePage.jsx"
import FavoritesPage from "./components/FavoritesPage.jsx"
import { FavoritesProvider } from "./context/FavoritesContext.jsx"

const route = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "recipe/:id", element: <RecipePage /> },
  { path: "favorites", element: <FavoritesPage /> },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FavoritesProvider>
      <RouterProvider router={route} />
    </FavoritesProvider>
  </StrictMode>,
)

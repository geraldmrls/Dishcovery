/* ============================================
   App.tsx — root component
   State to add:
   - recipes: Meal[] — list from search results
   - selectedRecipe: Meal | null — clicked recipe
   - search: string — search input value
   - loading: boolean
   - error: boolean
   ============================================ */

import SearchBar from './Components/Searchbar/Searchbar.tsx'
import RecipeGrid from './Components/Recipegrid/Recipegrid.tsx'
import EmptyState from './Components/Emptystate/Emptystate.tsx'
// import RecipeDetail from './Components/Recipedetail/Recipedetail.tsx'

// import RecipeDetail from './components/RecipeDetail/RecipeDetail'
import './App.css'

function App() {
  return (
    <div className="app">

      {/* Hero header */}
      <header className="app-header">
        <p className="app-eyebrow">What's cooking?</p>
        <h1 className="app-title">Find your next<br /><em>favourite recipe</em></h1>
      </header>

      {/* Search */}
      <SearchBar />

      {/* Grid — show when recipes exist and no recipe is selected */}
      <RecipeGrid />

      {/* Detail — show when a recipe is selected */}
      {/* <RecipeDetail /> */}

      {/* Empty state — show before first search */}
      <EmptyState />

    </div>
  )
}

export default App
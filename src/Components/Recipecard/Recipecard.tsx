/* ============================================
   RecipeCard.tsx
   Props to add:
   - meal: Meal
   - onClick: (meal: Meal) => void
   ============================================ */

import './RecipeCard.css'

function RecipeCard() {
  return (
    <div className="recipe-card">
      <img
        className="recipe-card-img"
        src="https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg"
        alt="Recipe"
      />
      <div className="recipe-card-body">
        <h2 className="recipe-card-name">Chicken Parmesan</h2>
        <div className="recipe-card-tags">
          <span className="recipe-tag accent">Italian</span>
          <span className="recipe-tag">Chicken</span>
        </div>
      </div>
    </div>
  )
}

export default RecipeCard
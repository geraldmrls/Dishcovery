/* ============================================
   RecipeDetail.tsx
   Props to add:
   - meal: Meal
   - onBack: () => void
   
   Note: The MealDB API returns ingredients as
   strIngredient1...strIngredient20 and measures
   as strMeasure1...strMeasure20. You'll need to
   loop through them and filter out empty ones.
   ============================================ */

import './Recipedetail.css'

function RecipeDetail() {
  return (
    <div className="detail-wrapper">

      <button className="back-btn">← Back to results</button>

      <div className="detail-layout">

        {/* Left — image */}
        <img
          className="detail-img"
          src="https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg"
          alt="Chicken Parmesan"
        />

        {/* Right — info */}
        <div>
          <p className="detail-category">Italian · Chicken</p>
          <h1 className="detail-name">Chicken Parmesan</h1>
          <p className="detail-origin">Origin: Italian</p>

          {/* Ingredients */}
          <p className="detail-section-title">Ingredients</p>
          <div className="ingredients-grid">
            <div className="ingredient-item">
              <span className="ingredient-dot"></span>
              <span>Chicken Breast</span>
              <span className="ingredient-measure">— 2 pieces</span>
            </div>
            <div className="ingredient-item">
              <span className="ingredient-dot"></span>
              <span>Parmesan</span>
              <span className="ingredient-measure">— 100g</span>
            </div>
            <div className="ingredient-item">
              <span className="ingredient-dot"></span>
              <span>Tomato Sauce</span>
              <span className="ingredient-measure">— 1 cup</span>
            </div>
            <div className="ingredient-item">
              <span className="ingredient-dot"></span>
              <span>Breadcrumbs</span>
              <span className="ingredient-measure">— 1/2 cup</span>
            </div>
          </div>

          {/* Instructions */}
          <p className="detail-section-title">Instructions</p>
          <p className="instructions-text">
            Preheat oven to 425°F. Pound chicken breasts to even thickness.
            Coat in breadcrumbs and parmesan. Bake for 20 minutes until golden.
            Top with tomato sauce and mozzarella and bake for another 5 minutes.
          </p>

          {/* YouTube link */}
          <a
            className="youtube-btn"
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
          >
            ▶ Watch on YouTube
          </a>
        </div>
      </div>
    </div>
  )
}

export default RecipeDetail
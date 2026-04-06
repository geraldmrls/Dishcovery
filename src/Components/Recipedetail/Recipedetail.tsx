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

import "./Recipedetail.css";

import type { Meal } from "../../App";

type RecipeDetailProps = {
  dataDetails: Meal | null;
  setMealId: (value: string | null)=>void
};

function RecipeDetail({ dataDetails, setMealId }: RecipeDetailProps) {
  function renderIngredients() {
    if (dataDetails) {
      const ingredients = Array.from({ length: 20 }, (_, i) => ({
        ingredient: dataDetails[`strIngredient${i + 1}` as keyof Meal],
        measure: dataDetails[`strMeasure${i + 1}` as keyof Meal],
      })).filter((item) => item.ingredient !== "" && item.ingredient !== null);

      return (
        <>
          {ingredients.map((item, i) => (
            <div className="ingredient-item" key={i}>
              <span className="ingredient-dot"></span>
              <span>{item.ingredient}</span>
              <span className="ingredient-measure">— {item.measure}</span>
            </div>
          ))}
        </>
      );
    }
  }

  function returnToResults(){
    setMealId(null)
  }

  return (
    <>
      {dataDetails && (
        <div className="detail-wrapper">
          <button className="back-btn"
            onClick={returnToResults}
          >← Back to results</button>

          <div className="detail-layout">
            {/* Left — image */}
            <img
              className="detail-img"
              src={dataDetails.strMealThumb}
              alt="Chicken Parmesan"
            />

            {/* Right — info */}
            <div>
              <p className="detail-category">
                {dataDetails.strArea} · {dataDetails.strCategory}
              </p>
              <h1 className="detail-name">{dataDetails.strMeal}</h1>
              <p className="detail-origin">Origin: {dataDetails.strArea}</p>

              {/* Ingredients */}
              <p className="detail-section-title">Ingredients</p>
              <div className="ingredients-grid">
                {renderIngredients()}
              </div>

              {/* Instructions */}
              <p className="detail-section-title">Instructions</p>
              <p className="instructions-text">
                {dataDetails.strInstructions}
              </p>

              {/* YouTube link */}
              <a
                className="youtube-btn"
                href={dataDetails.strYoutube}
                target="_blank"
                rel="noreferrer"
              >
                ▶ Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default RecipeDetail;

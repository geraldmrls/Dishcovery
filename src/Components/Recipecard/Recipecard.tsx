/* ============================================
   RecipeCard.tsx
   Props to add:
   - meal: Meal
   - onClick: (meal: Meal) => void
   ============================================ */

import "./Recipecard.css";

import type { Meal } from "../../App";

type RecipeCardProps = {
  meal: Meal
};

function RecipeCard({ meal }: RecipeCardProps) {
  return (
    <div className="recipe-card">
      <img
        className="recipe-card-img"
        src={meal.strMealThumb}
        alt="Recipe"
      />
      <div className="recipe-card-body">
        <h2 className="recipe-card-name">{meal.strMeal}</h2>
        <div className="recipe-card-tags">
          <span className="recipe-tag accent">{meal.strArea}</span>
          <span className="recipe-tag">{meal.strCategory}</span>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;

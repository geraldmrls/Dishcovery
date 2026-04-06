/* ============================================
   RecipeGrid.tsx
   Props to add:
   - meals: Meal[]
   - loading: boolean
   - onSelect: (meal: Meal) => void
   ============================================ */

import RecipeCard from "../Recipecard/Recipecard.tsx";
import "./Recipegrid.css";

import type { Meal } from "../../App.tsx";

type RecipeGridProps = {
  data: Meal[] | null;
  setMealId: (value: string) =>void
};

function RecipeGrid({ data, setMealId}: RecipeGridProps) {
  return (
    <div>
      {data !== null && (
        <div className="recipe-grid-header">
          <h2 className="recipe-grid-title">Results</h2>
          <span className="recipe-grid-count">
            {data?.length} recipes found
          </span>
        </div>
      )}

      {/* Loading skeleton — uncomment when loading === true */}
      {/* <div className="recipe-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div className="skeleton-card" key={i}>
            <div className="skeleton-img" />
            <div className="skeleton-body">
              <div className="skeleton-line long" />
              <div className="skeleton-line short" />
            </div>
          </div>
        ))}
      </div> */}

      {/* Recipes grid — show when meals.length > 0 */}
      <div className="recipe-grid">
        {data &&
          data.map((meal) => {
            return <RecipeCard key={meal.idMeal} meal={meal} setMealId={setMealId}/>;
          })}
      </div>
    </div>
  );
}

export default RecipeGrid;

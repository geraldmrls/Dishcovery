import { useEffect, useState } from "react";
import axios from "axios";

import SearchBar from "./Components/Searchbar/Searchbar.tsx";
import RecipeGrid from "./Components/Recipegrid/Recipegrid.tsx";
import EmptyState from "./Components/Emptystate/Emptystate.tsx";
import RecipeDetail from './Components/Recipedetail/Recipedetail.tsx'

import "./App.css";
import "./Appheader.css";

export interface Meal {
  idMeal: string;
  strMeal: string;
  strMealAlternate: string | null;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string;
  strIngredient1: string;
  strIngredient2: string;
  strIngredient3: string;
  strIngredient4: string;
  strIngredient5: string;
  strIngredient6: string;
  strIngredient7: string;
  strIngredient8: string;
  strIngredient9: string;
  strIngredient10: string;
  strIngredient11: string;
  strIngredient12: string;
  strIngredient13: string;
  strIngredient14: string;
  strIngredient15: string;
  strIngredient16: string | null;
  strIngredient17: string | null;
  strIngredient18: string | null;
  strIngredient19: string | null;
  strIngredient20: string | null;
  strMeasure1: string;
  strMeasure2: string;
  strMeasure3: string;
  strMeasure4: string;
  strMeasure5: string;
  strMeasure6: string;
  strMeasure7: string;
  strMeasure8: string;
  strMeasure9: string;
  strMeasure10: string;
  strMeasure11: string;
  strMeasure12: string;
  strMeasure13: string;
  strMeasure14: string;
  strMeasure15: string;
  strMeasure16: string | null;
  strMeasure17: string | null;
  strMeasure18: string | null;
  strMeasure19: string | null;
  strMeasure20: string | null;
  strSource: string | null;
  strImageSource: string | null;
  strCreativeCommonsConfirmed: string | null;
  dateModified: string | null;
}

function App() {
  const [data, setData] = useState<Meal[] | null>(null);
  const [dataDetails, setDataDetails] = useState<Meal | null>(null);
  const [mealName, setMealName] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const [mealId, setMealId] = useState<string | null>(null);

  // data names
  useEffect(() => {
    const fetchData = async () => {
      if (mealName === "") return;
      try {
        const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`);
        setData(response.data.meals);

      } catch {
        setError(true);
        setData(null);
      }
    };
    fetchData();
  }, [mealName]);

  // data name by id
  useEffect(() => {
    const fetchRecipeDetails = async () => {
      if (!mealId) return;
      try {
        const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
        setDataDetails(response.data.meals[0]);
        console.log(response.data.meals)
      } catch {
        setError(true);
        setData(null);
      }
    };
    fetchRecipeDetails();
  }, [mealId]);

  useEffect(() => {
    console.log(mealId);
  }, [mealId]);

  return (
    <div className="app">
      {/* Hero header */}
      <header className="app-header">
        <p className="app-eyebrow">What's cooking?</p>
        <h1 className="app-title">
          Find your next
          <br />
          <em>favourite recipe</em>
        </h1>
      </header>

      {/* Search */}
      <SearchBar setMealName={setMealName} />

      {/* Grid — show when recipes exist and no recipe is selected */}
      {!mealId && <RecipeGrid data={data} setMealId={setMealId} />}

      {/* Detail — show when a recipe is selected */}
      {mealId && <RecipeDetail dataDetails={dataDetails}/>}

      {/* Empty state — show before first search */}
      <EmptyState error={error} data={data} />
    </div>
  );
}

export default App;

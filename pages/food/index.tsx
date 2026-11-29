import Error from "next/error";
import RecipeList from "../../components/food/RecipeList";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import { useFetchRecipes } from "../../lib/datafetching/recipes";

export default function Food() {
  const recipes = useFetchRecipes();

  if (recipes.isLoading) {
    return <LoadingSpinner />;
  }

  if (!recipes.data) {
    return <Error statusCode={404} />;
  }

  return (
    <div className="m-auto max-w-2xl">
      <p className="text-xl mt-4">A collection of my favorite recipes.</p>
      <br />
      <RecipeList recipes={recipes.data} />
    </div>
  );
}

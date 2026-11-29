import Error from "next/error";
import { useRouter } from "next/router";
import { Recipe } from "../../components/food/Recipe";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import { useFetchRecipe } from "../../lib/datafetching/recipes";

export default function RecipePage() {
  const router = useRouter();
  const recipeName = router.query.id;

  if (!router.isReady) {
    return <LoadingSpinner />;
  }

  if (typeof recipeName != "string") {
    return <Error statusCode={404} />;
  }

  return <RecipeView recipeName={recipeName} />;
}

function RecipeView({ recipeName }: { recipeName: string }) {
  const recipe = useFetchRecipe(recipeName);

  if (recipe.isLoading) {
    return <LoadingSpinner />;
  }

  if (!recipe.data) {
    return <Error statusCode={404} />;
  }

  return <Recipe recipe={recipe.data} />;
}

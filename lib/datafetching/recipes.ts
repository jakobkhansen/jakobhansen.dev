import { useQuery } from "react-query";

export function useFetchRecipes() {
  const recipes = useQuery(
    ["recipes"],
    async () => await fetch("/api/recipes").then((r) => r.json()),
    { staleTime: 120000 },
  );

  return recipes;
}

export function useFetchRecipe(recipeName: string | string[] | undefined) {
  const recipe = useQuery(
    ["recipe", recipeName],
    async () => await fetch("/api/recipe/" + recipeName).then((r) => r.json()),
    { staleTime: 120000 },
  );

  return recipe;
}

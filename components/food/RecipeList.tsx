import Link from "next/link";
import { Recipe } from "../../lib/cooklang/types";

type Props = {
  recipes: Recipe[];
};

export default function RecipeList({ recipes }: Props) {
  const recipesSorted = useRecipeSort(recipes);
  return (
    <table className="mdx m-auto w-full max-w-2xl border-collapse border border-neutralgray">
      <thead>
        <tr className="border-b border-neutralgray">
          <th className="px-4 py-2 text-left">Dish</th>
          <th className="px-4 py-2 text-left">Tags</th>
        </tr>
      </thead>
      <tbody>
        {recipesSorted.map((recipe) => {
          const metadata = recipe.metadata.map;
          const filename = metadata.filename?.split(".")[0];
          return (
            <tr key={metadata.title} className="border-b border-neutralgray">
              <td className="px-4 py-2">
                <Link href={`/food/${filename}`}>{metadata.title}</Link>
              </td>
              <td className="px-4 py-2">{metadata.tags.join(", ")}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

const useRecipeSort = (recipes: Recipe[]) => {
  return recipes.sort((a, b) => {
    const titleA = a.metadata.map.title;
    const titleB = b.metadata.map.title;
    return titleA.localeCompare(titleB);
  });
};

import { Recipe } from "../model/recipe";

export const getRecipeIds = (recipes: Recipe[]): string[] => {
    return recipes.map((recipe: Recipe) => recipe.recipe_id as string);
}
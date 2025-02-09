import { Recipe } from "../model/recipe";

export const getRecipeIds = (recipes: Recipe[]): number[] => {
    return recipes.map((recipe: Recipe) => recipe.id as number);
}
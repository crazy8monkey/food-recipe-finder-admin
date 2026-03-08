import { Recipe } from "../model/recipe";

export const getRecipes = (recipes: Recipe[], showCase: string): Recipe[] => {
    return recipes.filter((recipe: Recipe) => recipe.show_case === showCase);
};
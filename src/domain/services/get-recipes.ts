import { Recipe } from "../model/recipe";

export const getRecipes = (recipes: Recipe[], showCase: boolean): Recipe[] => {
    return recipes.filter((recipe: Recipe) => recipe.show_case === showCase);
};
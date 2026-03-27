import { Recipe } from "../model/recipe";

export const getRecipes = (showCase: boolean, recipes?: Recipe[]): Recipe[] => {
    if (!recipes) return []
    
    return recipes.filter((recipe: Recipe) => recipe.show_case === showCase);
};
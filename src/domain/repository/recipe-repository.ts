import { Recipe } from "../model/recipe"

export interface IRecipeRepository {
    getRecipes(): Promise<Recipe[]>;
    getRecipe(id: number): Promise<Recipe>;
    remove(id: number): Promise<void>;
}
import { ImportRecipeResonse, NewRecipe, Recipe } from "../model/recipe"

export interface IRecipeRepository {
    getRecipes(): Promise<Recipe[]>;
    getRecipe(id: string): Promise<Recipe>;
    newRecipe(data: Recipe): Promise<NewRecipe>
    updateRecipe(id: string, data: Recipe): Promise<Recipe>;
    remove(id: string): Promise<void>;
    importIngredients(id: string, data: string): Promise<ImportRecipeResonse>;
}
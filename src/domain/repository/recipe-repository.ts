import { ImportIngredientsResponse, NewRecipe, Recipe, SaveRecipe } from "../model/recipe"

export interface IRecipeRepository {
    getRecipes(): Promise<Recipe[]>;
    getRecipe(id: string): Promise<Recipe>;
    newRecipe(data: SaveRecipe): Promise<NewRecipe>
    updateRecipe(id: string, data: SaveRecipe): Promise<Recipe>;
    remove(id: string): Promise<void>;
    importIngredients(id: string, data: string): Promise<ImportIngredientsResponse>;
}
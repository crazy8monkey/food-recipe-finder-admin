import { ImportRecipeResonse, NewRecipe, Recipe, RecipeIngredient } from "../model/recipe"

export interface IRecipeRepository {
    getRecipes(): Promise<Recipe[]>;
    getRecipe(id: number): Promise<Recipe>;
    newRecipe(data: Recipe): Promise<NewRecipe>
    updateRecipe(id: number, data: Recipe): Promise<Recipe>;
    remove(id: number): Promise<void>;
    getIngredientsList(id: number): Promise<RecipeIngredient[]>;
    updateIngredients(id: number, data: RecipeIngredient[]): Promise<any>
    getInstructions(id: number): Promise<string[]>;
    updateInstructions(id: number, data: string[]): Promise<any>
    getRelatedRecipes(id: number): Promise<Recipe[]>;
    updatedRelatedRecipes(id: number, data: number[]): Promise<void>;
    getCategories(id: number): Promise<Recipe[]>;
    updateCategories(id: number, data: number[]): Promise<void>;
    importIngredients(id: number, data: string): Promise<ImportRecipeResonse>;
}
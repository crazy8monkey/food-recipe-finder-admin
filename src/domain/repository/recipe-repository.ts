import { Category } from "../model/category";
import { ImportRecipeResonse, NewRecipe, Recipe, RecipeIngredient } from "../model/recipe"

export interface IRecipeRepository {
    getRecipes(): Promise<Recipe[]>;
    getRecipe(id: string): Promise<Recipe>;
    newRecipe(data: Recipe): Promise<NewRecipe>
    updateRecipe(id: string, data: Recipe): Promise<Recipe>;
    remove(id: string): Promise<void>;
    getIngredientsList(id: string): Promise<RecipeIngredient[]>;
    updateIngredients(id: string, data: RecipeIngredient[]): Promise<any>
    getInstructions(id: string): Promise<string[]>;
    updateInstructions(id: string, data: string[]): Promise<any>
    getRelatedRecipes(id: string): Promise<Recipe[]>;
    updatedRelatedRecipes(id: string, data: string[]): Promise<void>;
    getCategories(id: string): Promise<Category[]>;
    updateCategories(id: string, data: number[]): Promise<void>;
    importIngredients(id: number, data: string): Promise<ImportRecipeResonse>;
}
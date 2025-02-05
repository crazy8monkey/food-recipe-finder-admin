import { Ingredient, Recipe } from "../model/recipe"

export interface IRecipeRepository {
    getRecipes(): Promise<Recipe[]>;
    getRecipe(id: number): Promise<Recipe>;
    remove(id: number): Promise<void>;
    getIngredientsList(id: number): Promise<Ingredient[]>;
    getInstructions(id: number): Promise<string[]>;
    getDescription(id: number): Promise<string>;
    getRelatedRecipes(id: number): Promise<Recipe[]>;
    getCategories(id: number): Promise<Recipe[]>
}
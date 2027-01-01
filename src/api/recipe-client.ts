import { IRecipeRepository } from "../domain/repository/recipe-repository";
import BaseAPIClient from "./base-client";
import { ImportIngredientsResponse, NewRecipe, Recipe, SaveRecipe } from "../domain/model/recipe";

export default class RecipeClient extends BaseAPIClient implements IRecipeRepository {
    constructor() {
        super('/recipes')
    }

    async getRecipes(): Promise<Recipe[]> {
        return this.get<Recipe[]>('');
    }

    async getRecipe(id: string): Promise<Recipe> {
        return this.get<Recipe>(`/${id}`);
    }

    async newRecipe(data: SaveRecipe): Promise<NewRecipe> {
        return this.post<NewRecipe>('', data);
    }

    async updateRecipe(id: string, data: SaveRecipe): Promise<Recipe> {
        return this.put<Recipe>(`/${id}`, data);
    }

    async remove(id: string): Promise<void> {
        return this.delete(`/${id}`);
    }

    async importIngredients(id: string, data: string): Promise<ImportIngredientsResponse> {
        return this.post<ImportIngredientsResponse>(`/${id}/import-ingredients`, { ingredients: data });
    }
}

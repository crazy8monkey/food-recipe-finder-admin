import BaseAPIClient from "./base-client";
import { ImportRecipeResonse, NewRecipe, Recipe, SaveRecipe } from "../domain/model/recipe";

export default class RecipeClient extends BaseAPIClient<any> {
    constructor() {
        super('/recipes')
    }

    async getRecipes(): Promise<Recipe[]> {
        return await this.get<Recipe[]>(``).then((response) => response.data);
    }
    
    async getRecipe(id: string): Promise<Recipe> {
        return await this.get<Recipe>(`/${id}`).then((response) => response.data);
    }

    async newRecipe(data: SaveRecipe): Promise<NewRecipe> {
        return await this.post<NewRecipe>('', data).then((response) => response.data);
    }

    async updateRecipe(id: string, data: SaveRecipe): Promise<Recipe> {
        return await this.put<Recipe>(`/${id}`, data).then((response) => response.data)
      }
    
    async remove(id: string): Promise<void> {
        return await this.delete(`/${id}`);
    }

    async importIngredients(id: string, data: string): Promise<ImportRecipeResonse> {
        return await this.post<ImportRecipeResonse>(`/${id}/import-ingredients`, { ingredients: data }).then((response) => response.data);
    }
}
import BaseAPIClient from "./base-client";
import { ImportRecipeResonse, NewRecipe, Recipe, RecipeIngredient } from "../domain/model/recipe";
import { Category } from "../domain/model/category";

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

    async newRecipe(data: Recipe): Promise<NewRecipe> {
        return await this.post<NewRecipe>('', data).then((response) => response.data);
    }

    async updateRecipe(id: string, data: Recipe): Promise<Recipe> {
        return await this.put<Recipe>(`/${id}`, data).then((response) => response.data)
      }
    
    async remove(id: string): Promise<void> {
        return await this.delete(`/${id}`);
    }

    async getIngredientsList(id: string): Promise<RecipeIngredient[]> {
        return await this.get<RecipeIngredient[]>(`/${id}/ingredients`).then((response) => response.data);
    }

    async updateIngredients(id: string, data: RecipeIngredient[]): Promise<any> {
        return await this.post<any>(`/${id}/ingredients`, data).then((response) => response.data);
    }

    async getInstructions(id: string): Promise<string[]> {
        return await this.get<string[]>(`/${id}/instructions`).then((response) => response.data);
    }

    async updateInstructions(id: string, data: string[]): Promise<any> {
        return await this.post(`/${id}/instructions`, data).then((response) => response.data);
    }

    async getRelatedRecipes(id: string): Promise<Recipe[]> {
        return await this.get<Recipe[]>(`/${id}/associated`).then((response) => response.data);
    }

    async updatedRelatedRecipes(id: string, data: string[]): Promise<void> {
        return await this.post<void>(`/${id}/associated`, data).then((response) => response.data);
    }

    async getCategories(id: string): Promise<Category[]> {
        return await this.get<Category[]>(`/${id}/categories`).then((response) => response.data);
    }

    async updateCategories(id: string, data: number[]): Promise<void> {
        return await this.post<void>(`/${id}/categories`, data).then((response) => response.data);
    }

    async importIngredients(id: number, data: string): Promise<ImportRecipeResonse> {
        return await this.post<ImportRecipeResonse>(`/${id}/import-ingredients`, { ingredients: data }).then((response) => response.data);
    }
}
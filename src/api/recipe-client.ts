import BaseAPIClient from "./base-client";
import { Ingredient, Recipe, UpdateDescription } from "../domain/model/recipe";

export default class RecipeClient extends BaseAPIClient<any> {
    constructor() {
        super('/recipes')
    }

    async getRecipes(): Promise<Recipe[]> {
        return await this.get<Recipe[]>(``).then((response) => response.data);
    }
    
    async getRecipe(id: number): Promise<Recipe> {
        return await this.get<Recipe>(`/${id}`).then((response) => response.data);
    }

    async updateRecipe(id: number, data: Recipe): Promise<Recipe> {
        return await this.put<Recipe>(`/${id}`, data).then((response) => response.data)
      }
    
    async remove(id: number): Promise<void> {
        return await this.delete(`/${id}`);
    }

    async getIngredientsList(id: number): Promise<Ingredient[]> {
        return await this.get<Ingredient[]>(`/${id}/ingredients`).then((response) => response.data);
    }

    async updateIngredients(id: number, data: Ingredient[]): Promise<any> {
        return await this.post<any>(`/${id}/ingredients`, data).then((response) => response.data);
    }

    async getInstructions(id: number): Promise<string[]> {
        return await this.get<string[]>(`/${id}/instructions`).then((response) => response.data);
    }

    // UpdateInstructions(id, data) {
    //     return api.post(`${apiUrl}/${id}/instructions`, data).then((resp) => resp.data)
    //   }

    async getDescription(id: number): Promise<string> {
        return await this.get<string>(`/${id}/description`).then((response) => response.data);
    }

    async updateDescription(id: number, data: UpdateDescription): Promise<void> {
        return await this.put<void>(`/${id}/description`, data).then((response) => response.data);
    }

    async getRelatedRecipes(id: number): Promise<Recipe[]> {
        return await this.get<Recipe[]>(`/${id}/associated`).then((response) => response.data);
    }

    async getCategories(id: number): Promise<Recipe[]> {
        return await this.get<Recipe[]>(`/${id}/categories`).then((response) => response.data);
    }

    async updateCategories(id: number, data: number[]): Promise<void> {
        return await this.post<void>(`/${id}/categories`, data).then((response) => response.data);
    }
}
import BaseAPIClient from "./base-client";
import { Ingredient, Recipe } from "../domain/model/recipe";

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
    
    async remove(id: number): Promise<void> {
        return await this.delete(`/${id}`);
    }

    async getIngredientsList(id: number): Promise<Ingredient[]> {
        return await this.get<Ingredient[]>(`/${id}/ingredients`).then((response) => response.data);
    }

    async getInstructions(id: number): Promise<string[]> {
        return await this.get<string[]>(`/${id}/instructions`).then((response) => response.data);
    }

    async getDescription(id: number): Promise<string> {
        return await this.get<string>(`/${id}/description`).then((response) => response.data);
    }

    // AdditionList(id) {
    //     return api.get(`${apiUrl}/${id}/additions`).then((resp) => resp.data);
    //   }
}
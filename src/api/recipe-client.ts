import BaseAPIClient from "./base-client";
import { Login, TokenResponse } from "../data/model/login";
import { Recipe } from "../data/model/recipe";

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
}
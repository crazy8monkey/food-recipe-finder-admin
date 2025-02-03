import RecipeClient from "../../api/recipe-client";
import { Recipe } from "../model/recipe";
import { IRecipeRepository } from "../repository/recipe-repository";

export default class RecipeAdapter implements IRecipeRepository {
    private api: RecipeClient;

    constructor(api: RecipeClient) {
        this.api = api;
    }
    
    async getRecipes(): Promise<Recipe[]> {
        return await this.api.getRecipes();
    }

    async getRecipe(id: number): Promise<Recipe> {
        return await this.api.getRecipe(id);
    }
    
    async remove(id: number): Promise<void> {
        return await this.api.remove(id);
    }    

    async getIngredientsList(id: number): Promise<any[]> {
        return await this.api.getIngredientsList(id);
    }
}
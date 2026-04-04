import RecipeClient from "../../api/recipe-client";
import { ImportRecipeResonse, NewRecipe, Recipe, SaveRecipe } from "../model/recipe";
import { IRecipeRepository } from "../repository/recipe-repository";

export default class RecipeAdapter implements IRecipeRepository {
    private api: RecipeClient;

    constructor(api: RecipeClient) {
        this.api = api;
    }
    
    async getRecipes(): Promise<Recipe[]> {
        return await this.api.getRecipes();
    }

    async getRecipe(id: string): Promise<Recipe> {
        return await this.api.getRecipe(id);
    }

    async newRecipe(data: SaveRecipe): Promise<NewRecipe> {
        return await this.api.newRecipe(data);
    }

    async updateRecipe(id: string, data: SaveRecipe): Promise<Recipe> {
        return await this.api.updateRecipe(id, data);
    }
    
    async remove(id: string): Promise<void> {
        return await this.api.remove(id);
    }    

    async importIngredients(id: string, data: string): Promise<ImportRecipeResonse> {
        return await this.api.importIngredients(id, data);
    }
}
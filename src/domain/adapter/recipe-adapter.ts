import RecipeClient from "../../api/recipe-client";
import { Ingredient, NewRecipe, Recipe, UpdateDescription } from "../model/recipe";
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

    async newRecipe(data: Recipe): Promise<NewRecipe> {
        return await this.api.newRecipe(data);
    }

    async updateRecipe(id: number, data: Recipe): Promise<Recipe> {
        return await this.api.updateRecipe(id, data);
    }
    
    async remove(id: number): Promise<void> {
        return await this.api.remove(id);
    }    

    async getIngredientsList(id: number): Promise<Ingredient[]> {
        return await this.api.getIngredientsList(id);
    }

    async updateIngredients(id: number, data: Ingredient[]): Promise<any> {
        return await this.api.updateIngredients(id, data);
    }

    async getInstructions(id: number): Promise<string[]> {
        return await this.api.getInstructions(id);
    }

    async updateInstructions(id: number, data: string[]): Promise<any> {
        return await this.api.updateInstructions(id, data);
    }

    async updateDescription(id: number, data: UpdateDescription): Promise<void> {
        return await this.api.updateDescription(id, data);
    }

    async getDescription(id: number): Promise<string> {
        return await this.api.getDescription(id);
    }

    async getRelatedRecipes(id: number): Promise<Recipe[]> {
        return await this.api.getRelatedRecipes(id);
    }

    async updatedRelatedRecipes(id: number, data: number[]): Promise<void> {
        return await this.api.updatedRelatedRecipes(id, data);
    }

    async getCategories(id: number): Promise<Recipe[]> {
        return await this.api.getCategories(id);
    }

    async updateCategories(id: number, data: number[]): Promise<void> {
        return await this.api.updateCategories(id, data);
    }
}
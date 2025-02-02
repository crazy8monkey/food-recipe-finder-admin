import RecipeClient from "../../api/recipe-client";
import { IRecipeRepository } from "../interface/recipe-repository.interface";

export default class RecipeAdapter implements IRecipeRepository {
    private api: RecipeClient;

    constructor(api: RecipeClient) {
        this.api = api;
    }
    
    async remove(id: number): Promise<void> {
        return await this.api.remove(id);
    }    
}
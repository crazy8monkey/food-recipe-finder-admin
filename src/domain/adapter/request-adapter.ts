import { IRequestRepository } from "../repository/requests-repository";
import RecipeRequestClient from "../../api/requests-client";
import { Recipe } from "../model/recipe";

export default class RecipeRequestAdapter implements IRequestRepository {
    private api: RecipeRequestClient;
    
    constructor(api: RecipeRequestClient) {
        this.api = api;
    }
    
    async getRequests(): Promise<Recipe[]> {
        return this.api.getRequests();
    }

    async removeRequest(id: string): Promise<void> {
        return this.api.removeRequest(id);
    }

    async acceptRequest(recipe_id: string): Promise<void> {
        return this.api.acceptRequest(recipe_id);
    }


}
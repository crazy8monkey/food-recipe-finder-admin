import { IRequestRepository } from "../repository/requests-repository";
import { RecipeRequest } from "../model/recipe-request";
import RecipeRequestClient from "../../api/requests-client";

export default class RecipeRequestAdapter implements IRequestRepository {
    private api: RecipeRequestClient;
    
    constructor(api: RecipeRequestClient) {
        this.api = api;
    }
    
    async getRequests(): Promise<RecipeRequest[]> {
        return this.api.getRequests();
    }

    async removeRequest(id: number): Promise<void> {
        return this.api.removeRequest(id);
    }

    async acceptRequest(recipe_id: number): Promise<void> {
        return this.api.acceptRequest(recipe_id);
    }


}
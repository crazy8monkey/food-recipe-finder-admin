import { IRequestRepository } from "../domain/repository/requests-repository";
import BaseAPIClient from "./base-client";
import { Recipe } from "../domain/model/recipe";

export default class RecipeRequestClient extends BaseAPIClient implements IRequestRepository {
    constructor() {
        super('/requests')
    }

    async getRequests(): Promise<Recipe[]> {
        return this.get<Recipe[]>('');
    }

    async removeRequest(id: string): Promise<void> {
        return this.delete(`/${id}`);
    }

    async acceptRequest(recipe_id: string): Promise<void> {
        return this.post<void>(`/${recipe_id}`, null);
    }
}

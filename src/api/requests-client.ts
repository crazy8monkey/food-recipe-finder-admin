import BaseAPIClient from "./base-client";
import { Recipe } from "../domain/model/recipe";

export default class RecipeRequestClient extends BaseAPIClient<any> {
    constructor() {
        super('/requests')
    }

    async getRequests(): Promise<Recipe[]> {
        return await this.get<Recipe[]>(``).then((response) => response.data);
    }

    async removeRequest(id: string): Promise<void> {
        return await this.delete(`/${id}`);
    }

    async acceptRequest(recipe_id: string): Promise<void> {
        return await this.post<void>(`/${recipe_id}`, null).then((response) => response.data);
    }

}
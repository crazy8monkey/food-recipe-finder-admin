import BaseAPIClient from "./base-client";
import { RecipeRequest } from "../domain/model/recipe-request";

export default class RecipeRequestClient extends BaseAPIClient<any> {
    constructor() {
        super('/requests')
    }

    async getRequests(): Promise<RecipeRequest[]> {
        return await this.get<RecipeRequest[]>(``).then((response) => response.data);
    }

    async removeRequest(id: number): Promise<void> {
        return await this.delete(`/${id}`);
    }

    async acceptRequest(recipe_id: number): Promise<void> {
        return await this.post<void>(`/${recipe_id}`, null).then((response) => response.data);
    }

}
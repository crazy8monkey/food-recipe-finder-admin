import { RecipeRequest } from "../model/recipe-request";

export interface IRequestRepository {
    getRequests(): Promise<RecipeRequest[]>;
    removeRequest(id: number): Promise<void>;
    acceptRequest(recipe_id: number): Promise<void>
}
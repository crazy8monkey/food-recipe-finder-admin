import { Recipe } from "../model/recipe";

export interface IRequestRepository {
    getRequests(): Promise<Recipe[]>;
    removeRequest(id: string): Promise<void>;
    acceptRequest(recipe_id: string): Promise<void>
}
export interface RecipeRequest {
    id: number;
    recipe_id: number;
    request_type: number;
    recipe?: string;
    attribution?: string;
}
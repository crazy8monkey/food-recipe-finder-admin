import { Recipe } from "../../data/model/recipe"

export interface IRecipeRepository {
    getRecipe(id: number): Promise<Recipe>
    remove(id: number): Promise<void>
}
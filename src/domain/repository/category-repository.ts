import { Category, SwitchCategory } from "../model/category";
import { Recipe } from "../model/recipe";

export interface ICategoryRepository {
    getCategories(): Promise<Category[]>;
    getCategory(id: string): Promise<Category>;
    createCategory(data: Category): Promise<Category>;
    updateCategory(id:string, data: Category): Promise<Category>;
    removeCategory(id: string): Promise<void>;
    getRecipes(id: string): Promise<Recipe[]>;
    switchRecipe(id: string, payload: SwitchCategory): Promise<Recipe>
}
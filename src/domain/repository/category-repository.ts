import { Category, CategoryInput, SwitchCategory } from "../model/category";
import { Recipe } from "../model/recipe";

export interface ICategoryRepository {
    getCategories(): Promise<Category[]>;
    getCategory(id: string): Promise<Category>;
    createCategory(data: CategoryInput): Promise<Category>;
    updateCategory(id:string, data: CategoryInput): Promise<Category>;
    removeCategory(id: string): Promise<void>;
    getRecipes(id: string): Promise<Recipe[]>;
    switchRecipe(id: string, payload: SwitchCategory): Promise<Recipe>
}
import CategoryClient from "../../api/category-client";
import { Category, SwitchCategory } from "../model/category";
import { Recipe } from "../model/recipe";
import { ICategoryRepository } from "../repository/category-repository";

export default class CategoryAdapter implements ICategoryRepository {
    private api: CategoryClient;

    constructor(api: CategoryClient) {
        this.api = api;
    }
    
    async getCategory(id: string): Promise<Category> {
        return await this.api.getCategory(id);
    }

    async createCategory(data: Category): Promise<Category> {
        return await this.api.createCategory(data);
    }
    
    async getCategories(): Promise<Category[]> {
        return await this.api.getCategories();
    }

    async updateCategory(id: string, data: Category): Promise<Category> {
        return await this.api.updateCategory(id, data);
    }

    async removeCategory(id: string): Promise<void> {
        return await this.api.removeCategory(id);
    }

    async getRecipes(id: string): Promise<Recipe[]> {
        return await this.api.getRecipes(id);
    }

    async switchRecipe(id: string, payload: SwitchCategory): Promise<Recipe> {
        return await this.api.switchRecipe(id, payload);
    }
}
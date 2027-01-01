import { ICategoryRepository } from "../domain/repository/category-repository";
import BaseAPIClient from "./base-client";
import { Category, CategoryInput, SwitchCategory } from "../domain/model/category";
import { Recipe } from "../domain/model/recipe";

export default class CategoryClient extends BaseAPIClient implements ICategoryRepository {
    constructor() {
        super('/categories')
    }

    async getCategories(): Promise<Category[]> {
        return this.get<Category[]>('');
    }

    async createCategory(data: CategoryInput): Promise<Category> {
        return this.post<Category>('', data);
    }

    async getCategory(id: string): Promise<Category> {
        return this.get<Category>(`/${id}`);
    }

    async updateCategory(id: string, data: CategoryInput): Promise<Category> {
        return this.put<Category>(`/${id}`, data);
    }

    async removeCategory(id: string): Promise<void> {
        return this.delete(`/${id}`);
    }

    async getRecipes(id: string): Promise<Recipe[]> {
        return this.get<Recipe[]>(`/${id}/recipes`);
    }

    async switchRecipe(id: string, payload: SwitchCategory): Promise<Recipe> {
        return this.put<Recipe>(`/${id}/recipes`, payload);
    }
}

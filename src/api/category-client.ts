import BaseAPIClient from "./base-client";
import { Category, SwitchCategory } from "../domain/model/category";
import { Recipe } from "../domain/model/recipe";

export default class CategoryClient extends BaseAPIClient<any> {
    constructor() {
        super('/categories')
    }
    
    async getCategories(): Promise<Category[]> {
        return await this.get<Category[]>('').then((response) => response.data);
    }

    async createCategory(data: Category): Promise<Category> {
        return await this.post<Category>(``, data).then((response) => response.data);
    }

    async getCategory(id: string): Promise<Category> {
        return await this.get<Category>(`/${id}`).then((response) => response.data);
    }

    async updateCategory(id:string, data: Category): Promise<Category> {
        return await this.put<Category>(`/${id}`, data).then((response) => response.data);
    }

    async removeCategory(id: string): Promise<void> {
        return await this.delete(`/${id}`);
    }   

    async getRecipes(id: string): Promise<Recipe[]> {
        return await this.get<Recipe[]>(`/${id}/recipes`).then((response) => response.data);
    }

    async switchRecipe(id: string, payload: SwitchCategory): Promise<Recipe> {
        return await this.put<Recipe>(`/${id}/recipes`, payload).then((response) => response.data);
    }
}
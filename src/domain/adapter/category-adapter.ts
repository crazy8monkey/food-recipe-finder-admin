import CategoryClient from "../../api/category-client";
import { Category } from "../model/category";
import { ICategoryRepository } from "../repository/category-repository";

export default class CategoryAdapter implements ICategoryRepository {
    private api: CategoryClient;

    constructor(api: CategoryClient) {
        this.api = api;
    }
    
    async getCategory(id: number): Promise<Category> {
        return await this.api.getCategory(id);
    }

    async createCategory(data: Category): Promise<Category> {
        return await this.api.createCategory(data);
    }
    
    async getCategories(): Promise<Category[]> {
        return await this.api.getCategories();
    }

    async updateCategory(id: number, data: Category): Promise<Category> {
        return await this.api.updateCategory(id, data);
    }

    async removeCategory(id: number): Promise<void> {
        return await this.api.removeCategory(id);
    }
    
}
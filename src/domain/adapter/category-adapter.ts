import CategoryClient from "../../api/category-client";
import { Category } from "../model/category";
import { ICategoryRepository } from "../repository/category-repository";

export default class CategoryAdapter implements ICategoryRepository {
    private api: CategoryClient;

    constructor(api: CategoryClient) {
        this.api = api;
    }
    
    async getCategories(): Promise<Category[]> {
        return await this.api.getCategories();
    }

    async removeCategory(id: number): Promise<void> {
        return await this.api.removeCategory(id);
    }
    
}
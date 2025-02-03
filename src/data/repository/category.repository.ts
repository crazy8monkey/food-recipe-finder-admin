import CategoryClient from "../../api/category-client";
import { ICategoryRepository } from "../../domain/interface/category-repository.interface";
import { Category } from "../model/category";

export default class CategoryRepository implements ICategoryRepository {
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
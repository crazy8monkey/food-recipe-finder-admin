import BaseAPIClient from "./base-client";
import { Category } from "../domain/model/category";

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

    async getCategory(id: number): Promise<Category> {
        return await this.get<Category>(`/${id}`).then((response) => response.data);
    }

    async updateCategory(id:number, data: Category): Promise<Category> {
        return await this.put<Category>(`/${id}`, data).then((response) => response.data);
    }

    async removeCategory(id: number): Promise<void> {
        return await this.delete(`/${id}`);
    }   
}
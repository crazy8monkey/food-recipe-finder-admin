import BaseAPIClient from "./base-client";
import { Nutrition } from "../domain/model/nutrition";
import { Product } from "../domain/model/product";

export default class IngredientClient extends BaseAPIClient<any> {
    constructor() {
        super('/nutrition')
    }
    
    async getList(): Promise<Nutrition[]> {
        return await this.get<Nutrition[]>('').then((response) => response.data);
    }

    async getItem(id: number): Promise<Nutrition> {
        return await this.get<Nutrition>(`/${id}`).then((response) => response.data);
    }

    async createItem(data: Nutrition): Promise<Nutrition> {
        return await this.post<Nutrition>(``, data).then((response) => response.data);
    }

    async updateItem(id: number, data: Nutrition): Promise<Nutrition> {
        return await this.put<Nutrition>(`/${id}`, data).then((response) => response.data);
    }

    async remove(id: number): Promise<void> {
        return await this.delete(`/${id}`)
    }

    async getIngredienProducts(id: number): Promise<Product[]> {
        return await this.get<Product[]>(`/${id}/products`).then((response) => response.data)
    }

    async saveProducts(id: number, data: Product[]): Promise<Product[]> {
        return await this.post<Product[]>(`/${id}/products`, data).then((resp) => resp.data);
    }
}
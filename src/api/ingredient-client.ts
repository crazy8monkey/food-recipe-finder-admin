import BaseAPIClient from "./base-client";
import { Product } from "../domain/model/product";
import { Ingredient } from "../domain/model/ingredient";

export default class IngredientClient extends BaseAPIClient<any> {
    constructor() {
        super('/ingredient')
    }
    
    async getList(): Promise<Ingredient[]> {
        return await this.get<Ingredient[]>('').then((response) => response.data);
    }

    async getItem(id: string): Promise<Ingredient> {
        return await this.get<Ingredient>(`/${id}`).then((response) => response.data);
    }

    async createItem(data: Ingredient): Promise<Ingredient> {
        return await this.post<Ingredient>(``, data).then((response) => response.data);
    }

    async updateItem(id: string, data: Ingredient): Promise<Ingredient> {
        return await this.put<Ingredient>(`/${id}`, data).then((response) => response.data);
    }

    async remove(id: string): Promise<void> {
        return await this.delete(`/${id}`)
    }

    async getIngredienProducts(id: number): Promise<Product[]> {
        return await this.get<Product[]>(`/${id}/products`).then((response) => response.data)
    }

    async saveProducts(id: number, data: Product[]): Promise<Product[]> {
        return await this.post<Product[]>(`/${id}/products`, data).then((resp) => resp.data);
    }
}
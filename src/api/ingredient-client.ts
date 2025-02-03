import BaseAPIClient from "./base-client";
import { Ingredient } from "../domain/model/ingredient";

export default class IngredientClient extends BaseAPIClient<any> {
    constructor() {
        super('/nutrition')
    }
    
    async getList(): Promise<Ingredient[]> {
        return await this.get<Ingredient[]>('').then((response) => response.data);
    }

    async getItem(id: number): Promise<Ingredient> {
        return await this.get<Ingredient>(`/${id}`).then((response) => response.data);
    }

    async updateItem(id: number, data: Ingredient): Promise<Ingredient> {
        return await this.put<Ingredient>(`/${id}`, data).then((response) => response.data);
    }

    async remove(id: number): Promise<void> {
        return await this.delete(`/${id}`)
    }

}
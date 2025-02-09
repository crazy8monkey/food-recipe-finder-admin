import BaseAPIClient from "./base-client";
import { Nutrition } from "../domain/model/nutrition";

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

}
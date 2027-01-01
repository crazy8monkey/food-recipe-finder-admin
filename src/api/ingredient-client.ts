import { IIngredientRepository } from "../domain/repository/ingredient-repository";
import BaseAPIClient from "./base-client";
import { Ingredient, SaveIngredient } from "../domain/model/ingredient";

export default class IngredientClient extends BaseAPIClient implements IIngredientRepository {
    constructor() {
        super('/ingredient')
    }

    async getList(): Promise<Ingredient[]> {
        return this.get<Ingredient[]>('');
    }

    async getItem(id: string): Promise<Ingredient> {
        return this.get<Ingredient>(`/${id}`);
    }

    async createItem(data: SaveIngredient): Promise<Ingredient> {
        return this.post<Ingredient>('', data);
    }

    async updateItem(id: string, data: SaveIngredient): Promise<Ingredient> {
        return this.put<Ingredient>(`/${id}`, data);
    }

    async remove(id: string): Promise<void> {
        return this.delete(`/${id}`);
    }
}

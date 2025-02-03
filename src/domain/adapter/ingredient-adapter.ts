import IngredientClient from "../../api/ingredient-client";
import { Ingredient } from "../model/ingredient";
import { IIngredientRepository } from "../repository/ingredient-repository";

export default class IngredientAdapter implements IIngredientRepository {
    private api: IngredientClient;

    constructor(api: IngredientClient) {
        this.api = api;
    }
    
    async getList(): Promise<Ingredient[]> {
        return await this.api.getList();
    }

    async getItem(id: number): Promise<Ingredient> {
        return await this.api.getItem(id)
    }

    async updateItem(id: number, data: Ingredient): Promise<Ingredient> {
        return await this.api.updateItem(id, data);
    }
    
    async remove(id: number): Promise<void> {
        return await this.api.remove(id);
    }

}
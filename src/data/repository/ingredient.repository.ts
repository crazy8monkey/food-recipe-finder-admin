import IngredientClient from "../../api/ingredient-client";
import { IIngredientRepository } from "../../domain/interface/ingredient-repository.interface";
import { Ingredient } from "../model/ingredient";

export default class IngredientRepository implements IIngredientRepository {
    private api: IngredientClient;
    
    constructor(api: IngredientClient) {
        this.api = api;
    }
    
    async getList(): Promise<Ingredient[]> {
        return await this.api.getList()
    }

    async remove(id: number): Promise<void> {
        return await this.api.remove(id);
    }
    
}
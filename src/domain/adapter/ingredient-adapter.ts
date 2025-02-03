import IngredientClient from "../../api/ingredient-client";
import { IIngredientRepository } from "../interface/ingredient-repository.interface";

export default class IngredientAdapter implements IIngredientRepository {
    private api: IngredientClient;

    constructor(api: IngredientClient) {
        this.api = api;
    }
    
    async getList(): Promise<any[]> {
        return await this.api.getList();
    }
    
    async remove(id: number): Promise<void> {
        return await this.api.remove(id);
    }

}
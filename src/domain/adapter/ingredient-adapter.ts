import IngredientClient from "../../api/ingredient-client";
import { Ingredient } from "../model/ingredient";
import { Product } from "../model/product";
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

    async creatItem(data: Ingredient): Promise<Ingredient> {
        return await this.api.createItem(data);
    }

    async updateItem(id: number, data: Ingredient): Promise<Ingredient> {
        return await this.api.updateItem(id, data);
    }
    
    async remove(id: number): Promise<void> {
        return await this.api.remove(id);
    }

    async getIngredienProducts(id: number): Promise<Product[]> {
        return await this.api.getIngredienProducts(id);
    }

    async saveProducts(id: number, data: Product[]): Promise<Product[]> {
        return await this.api.saveProducts(id, data);
    }

}
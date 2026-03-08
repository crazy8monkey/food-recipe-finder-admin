import { Ingredient } from "../model/ingredient";
import { Product } from "../model/product";

export interface IIngredientRepository {
    getList(): Promise<Ingredient[]>;
    getItem(id: string): Promise<Ingredient>;
    creatItem(data: Ingredient): Promise<Ingredient>;
    updateItem(id: string, data: Ingredient): Promise<Ingredient>;
    remove(id: string): Promise<void>;
    getIngredienProducts(id: number): Promise<Product[]>;
    saveProducts(id: number, data: Product[]): Promise<Product[]>;
}
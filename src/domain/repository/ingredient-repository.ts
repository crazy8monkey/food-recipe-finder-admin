import { Ingredient } from "../model/ingredient";
import { Product } from "../model/product";

export interface IIngredientRepository {
    getList(): Promise<Ingredient[]>;
    getItem(id: number): Promise<Ingredient>;
    creatItem(data: Ingredient): Promise<Ingredient>;
    updateItem(id: number, data: Ingredient): Promise<Ingredient>;
    remove(id: number): Promise<void>;
    getIngredienProducts(id: number): Promise<Product[]>;
    saveProducts(id: number, data: Product[]): Promise<Product[]>;
}
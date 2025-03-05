import { Nutrition } from "../model/nutrition";
import { Product } from "../model/product";

export interface IIngredientRepository {
    getList(): Promise<Nutrition[]>;
    getItem(id: number): Promise<Nutrition>;
    creatItem(data: Nutrition): Promise<Nutrition>;
    updateItem(id: number, data: Nutrition): Promise<Nutrition>;
    remove(id: number): Promise<void>;
    getIngredienProducts(id: number): Promise<Product[]>;
    saveProducts(id: number, data: Product[]): Promise<Product[]>;
}
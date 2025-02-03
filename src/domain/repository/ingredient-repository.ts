import { Nutrition } from "../model/nutrition";

export interface IIngredientRepository {
    getList(): Promise<Nutrition[]>;
    getItem(id: number): Promise<Nutrition>;
    updateItem(id: number, data: Nutrition): Promise<Nutrition>;
    remove(id: number): Promise<void>
}
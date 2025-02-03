import { Ingredient } from "../model/ingredient";

export interface IIngredientRepository {
    getList(): Promise<Ingredient[]>;
    getItem(id: number): Promise<Ingredient>;
    updateItem(id: number, data: Ingredient): Promise<Ingredient>;
    remove(id: number): Promise<void>
}
import { Ingredient } from "../model/ingredient";

export interface IIngredientRepository {
    getList(): Promise<Ingredient[]>;
    remove(id: number): Promise<void>
}
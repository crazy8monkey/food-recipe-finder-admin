import { Ingredient } from "../../data/model/ingredient";

export interface IIngredientRepository {
    getList(): Promise<Ingredient[]>;
    remove(id: number): Promise<void>
}
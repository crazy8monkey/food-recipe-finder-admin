import { Ingredient, SaveIngredient } from "../model/ingredient";

export interface IIngredientRepository {
    getList(): Promise<Ingredient[]>;
    getItem(id: string): Promise<Ingredient>;
    createItem(data: SaveIngredient): Promise<Ingredient>;
    updateItem(id: string, data: SaveIngredient): Promise<Ingredient>;
    remove(id: string): Promise<void>;
}
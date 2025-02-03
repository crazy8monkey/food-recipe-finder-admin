import BaseAPIClient from "./base-client";
import { Ingredient } from "../domain/model/ingredient";

export default class IngredientClient extends BaseAPIClient<any> {
    constructor() {
        super('/nutrition')
    }
    
    async getList(): Promise<Ingredient[]> {
        return await this.get<Ingredient[]>('').then((response) => response.data);
    }

    async remove(id: number): Promise<void> {
        return await this.delete(`/${id}`)
    }

}
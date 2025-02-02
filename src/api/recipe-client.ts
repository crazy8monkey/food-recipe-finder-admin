import BaseAPIClient from "./base-client";
import { Login, TokenResponse } from "../data/model/login";

export default class RecipeClient extends BaseAPIClient<any> {
    constructor() {
        super('/recipes')
    }
    
    async remove(id: number): Promise<void> {
        return await this.delete('');
    }
}
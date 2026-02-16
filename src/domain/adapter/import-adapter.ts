import ImportClient from "../../api/import-client";
import { IImportRepository } from "../repository/import-repository";

export default class ImportAdapter implements IImportRepository {
    private api: ImportClient;
        
    constructor(api: ImportClient) {
        this.api = api;
    }

    async saveRecipes(data: FormData): Promise<any> {
        return await this.api.saveRecipes(data);
    }
    
}
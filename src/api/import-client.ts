import { IImportRepository } from "../domain/repository/import-repository";
import { ImportResult } from "../domain/model/import";
import BaseAPIClient from "./base-client";

export default class ImportClient extends BaseAPIClient implements IImportRepository {
    constructor() {
        super('/import', 'multipart/form-data')
    }

    async saveRecipes(data: FormData): Promise<ImportResult> {
        return this.post<ImportResult>('', data);
    }
}

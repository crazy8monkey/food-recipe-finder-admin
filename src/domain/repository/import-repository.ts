import { ImportResult } from "../model/import";

export interface IImportRepository {
    saveRecipes(data: FormData): Promise<ImportResult>
}

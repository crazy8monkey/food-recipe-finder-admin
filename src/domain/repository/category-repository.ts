import { Category } from "../model/category";

export interface ICategoryRepository {
    getCategories(): Promise<Category[]>;
    getCategory(id: string): Promise<Category>;
    createCategory(data: Category): Promise<Category>;
    updateCategory(id:string, data: Category): Promise<Category>;
    removeCategory(id: string): Promise<void>;
}
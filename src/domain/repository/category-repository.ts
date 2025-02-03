import { Category } from "../model/category";

export interface ICategoryRepository {
    getCategories(): Promise<Category[]>;
    getCategory(id: number): Promise<Category>;
    updateCategory(id:number, data: Category): Promise<Category>;
    removeCategory(id: number): Promise<void>;
}
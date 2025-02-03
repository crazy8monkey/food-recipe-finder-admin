import { Category } from "../../data/model/category";

export interface ICategoryRepository {
    getCategories(): Promise<Category[]>;
    removeCategory(id: number): Promise<void>;
}
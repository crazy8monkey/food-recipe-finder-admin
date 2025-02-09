import { Category } from "../model/category";

export const getCategoryIds = (categories: Category[]): number[] => {
    return categories.map((category: Category) => category.id as number)
}
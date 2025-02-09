import { Category } from "../model/category";

export const getCategoryIds = (categories: Category[]) => {
    return categories.map((category: Category) => category.id as number)
}
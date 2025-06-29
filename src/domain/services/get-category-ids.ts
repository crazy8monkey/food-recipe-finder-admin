import { Category } from "../model/category";

export const getCategoryIds = (categories: Category[]): any[] => {
    console.log("categories => ", categories);
    return categories.map((category: Category) =>
        category.id === 0 ? category.name : category.id
    );
};
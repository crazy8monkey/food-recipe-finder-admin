import { Category } from "../model/category";

export const getCategoryIds = (categories: Category[]): any[] => {
    console.log("categories => ", categories);
    return categories.map((category: Category) =>
        category.category_id === "" ? category.name : category.category_id
    );
};
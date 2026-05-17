export interface Category {
    category_id?: string;
    name: string;
}

export interface SaveCategory {
    id?:string;
    category: Category
}

export interface CategoryItem {
    id: number;
    name: string;
    analyze_category: boolean;
}

export interface SwitchCategory {
    current_category: string;
    recipe_id: string;
    category_id: string;
}
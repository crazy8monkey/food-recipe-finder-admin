export interface Category {
    category_id?: string;
    name: string;
    analyze_category: boolean;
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
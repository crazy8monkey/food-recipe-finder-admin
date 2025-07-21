export interface Category {
    id?: number;
    name: string;
    analyze_category: boolean;
}

export interface SaveCategory {
    id?:number;
    category: Category
}

export interface CategoryItem {
    id: number;
    name: string;
    analyze_category: boolean;
}
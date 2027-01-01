export interface Category {
    category_id: string;
    name: string;
    recipe_count?: number;
}

export type CategoryInput = Pick<Category, 'name'>;

export interface SaveCategory {
    id?: string;
    category: CategoryInput;
}

export interface SwitchCategory {
    recipe_id: string;
    category_id: string;
}

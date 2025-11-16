export interface Nutrition {
    id?: number;
    name: string;
    product_count?:number;
    nutrition?:string;
}

export interface SaveNutrition {
    id?:number;
    nutrition: Nutrition
}

export interface SelectedNutrition {
    id: number;
    name: string;
}
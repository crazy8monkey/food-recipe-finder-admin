export interface Product {
    id?: number;
    image: string;
    ingredient_id?: number;
    link: string;
}

export interface SaveProducts {
    ingredient_id: number;
    products: Product[]
}
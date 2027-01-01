export interface Ingredient {
    ingredient_id: string;
    name: string;
    affiliate_link: string;
}

export interface SaveIngredient extends Omit<Ingredient, 'ingredient_id'> {
    ingredient_id?: string;
}

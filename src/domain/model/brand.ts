export interface SaveBrand {
    name: string;
    url: string | null;
    image: string | null;
    // Hex color shown behind the image, so white transparent logos are visible
    image_background?: string | null;
    selling_ingredients: string[];
}

export interface Brand extends SaveBrand {
    brand_id: string;
    created_at?: string | null;
    updated_at?: string | null;
}

export interface BrandIngredient {
    ingredient_id: string;
    name: string | null;
}

// A single brand comes back with its ingredients' names, the list only has their ids
export interface BrandDetail extends Omit<Brand, 'selling_ingredients'> {
    selling_ingredients: BrandIngredient[];
}

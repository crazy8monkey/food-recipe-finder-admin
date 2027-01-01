import { Category } from "./category";

export interface RecipeIngredient {
  ingredient_id: string;
  name: string;
}

export interface Recipe {
  recipe_id: string;
  name: string;
  categories: Category[];
  ingredients: RecipeIngredient[];
  url: string;
  visible: boolean;
  // The API returns null for recipes that never had an image
  image: string | null;
  attribution: string;
  request_type?: number;
}

export interface SaveRecipe extends Omit<Recipe, 'recipe_id' | 'ingredients'> {
  recipe_id?: string;
  ingredients: string[];
}

export interface NewRecipe {
  id: string;
}

export interface ImportIngredientsResponse {
  unmatched_items: string[];
}

import { Category } from "./category";


export interface Recipe {
  recipe_id?: string;
  name: string; 
  categories:Category[];
  ingredients:RecipeIngredient[];
  url: string; 
  visible: boolean; 
  recipe_image: string;
  attribution: string;
  request_type?: number;
}

export interface RecipeIngredient {
  ingredient_id: string;
  measurement: string;
  notes: string;
  name:string;
}

export interface NewRecipe {
  id: string;
}

export interface ImportRecipeResonse {
    unmatched_items: string[]
}

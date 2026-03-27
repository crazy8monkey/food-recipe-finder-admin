import { Category } from "./category";


export interface Recipe {
  recipe_id?: string;
  name: string; 
  categories:Category[];
  ingredients:RecipeIngredient[];
  steps: string[];
  associated:Recipe[];
  associated_ids?:string[];
  url: string; 
  visible: boolean; 
  show_case: boolean;
  recipe_image: string;
  attribution: string;
  exclusive: string;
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

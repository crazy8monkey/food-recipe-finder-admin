import { Category } from "./category";


export interface Recipe {
  recipe_id?: string;
  name: string; 
  categories:Category[];
  ingredients:RecipeIngredient[];
  ingredienIds?: string[];
  url: string; 
  visible: boolean; 
  image: string;
  attribution: string;
  request_type?: number;
}

export interface SaveRecipe {
  recipe_id?: string;
  name: string; 
  categories:Category[];
  ingredients:string[];
  url: string; 
  visible: boolean; 
  image: string;
  attribution: string;
  request_type?: number;
}


export interface RecipeIngredient {
  ingredient_id: string;
  name:string;
}

export interface NewRecipe {
  id: string;
}

export interface ImportRecipeResonse {
    unmatched_items: string[]
}

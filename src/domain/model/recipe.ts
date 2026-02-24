export interface Recipe {
  id?: number;
  name: string; 
  categories?:string[]
  url: string; 
  visible: boolean; 
  show_case: boolean;
  recipe_image: string;
  attribution: string;
  exclusive: boolean;
}

export interface RecipeIngredient {
  id?:number; 
  ingredient_id: number;
  measurement: string;
  notes: string;
  recipe_id?: number;
  name?:string;
}

export interface SaveRecipe {
    id?:number;
    recipe: Recipe;
    categorIds: number[];
    ingredients: RecipeIngredient[];
    instructions: string[];
    relatedRecipes: number[];
}

export interface NewRecipe {
  id: number;
}

export interface ImportRecipeResonse {
    unmatched_items: string[]
}

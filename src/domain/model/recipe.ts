export interface Recipe {
  recipe_id?: string;
  name: string; 
  categories?:string[]
  url: string; 
  visible: string; 
  show_case: string;
  recipe_image: string;
  attribution: string;
  exclusive: string;
}

export interface RecipeIngredient {
  id?:string; 
  ingredient_id: string;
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
    relatedRecipes: string[];
}

export interface NewRecipe {
  id: number;
}

export interface ImportRecipeResonse {
    unmatched_items: string[]
}

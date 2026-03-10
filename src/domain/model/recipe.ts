export interface RecipeCategory {
  category_id: string;
  name: string;
}


export interface Recipe {
  recipe_id?: string;
  name: string; 
  categories?:RecipeCategory[]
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
  recipe_id?: string;
  name?:string;
}

export interface SaveRecipe {
    id?:string;
    recipe: Recipe;
    categorIds: number[];
    ingredients: RecipeIngredient[];
    instructions: string[];
    relatedRecipes: string[];
}

export interface NewRecipe {
  id: string;
}

export interface ImportRecipeResonse {
    unmatched_items: string[]
}

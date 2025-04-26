export interface Recipe {
  id?: number;
  name: string; 
  categories?:string[]
  url: string; 
  visible: boolean; 
  page_id: number;
  recipe_image: string;
  description: string;
}

export interface Ingredient {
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
    ingredients: Ingredient[];
    instructions: string[];
    relatedRecipes: number[];
}

export interface NewRecipe {
  id: number;
}

export interface RecipeDetail {
  isError: boolean;
  isLoading: boolean;
  isFetched: boolean;
  recipe: Recipe;
}


export interface Recipe {
  id?: number;
  name: string; 
  categories?:string[]
  url: string; 
  visible: boolean; 
  page_id: number;
  recipe_image: string
  blogger_id: number;
}

export interface Ingredient {
  id?:number; 
  ingredient_id: number;
  measurement: string;
  notes: string;
  recipe_id?: number;
  name?:string;
}

export interface Recipe {
    id?: number;
    name: string; 
    categories?:string[]
    url: string; 
    visible: number; 
    page_id: number;
    recipe_image: string
    blogger_id: number;
  }
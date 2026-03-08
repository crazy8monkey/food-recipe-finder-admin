import { Ingredient } from "../model/ingredient";
import { RecipeIngredient } from "../model/recipe";

export const nutritionToIngredients = (nutrition: Ingredient[]): RecipeIngredient[] => {
    return nutrition.map((item: Ingredient) => {
        return {
            name: item.name as string,
            ingredient_id: item.ingredient_id as string,
            measurement: '',
            notes: '',
            recipe_id: 0
        };
    });    
};
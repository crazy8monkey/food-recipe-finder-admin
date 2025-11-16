import { Nutrition } from "../model/nutrition";
import { Ingredient, Recipe } from "../model/recipe";

export const nutritionToIngredients = (nutrition: Nutrition[]): Ingredient[] => {
    return nutrition.map((item: Nutrition) => {
        return {
            name: item.name as string,
            ingredient_id: item.id as number,
            measurement: '',
            notes: '',
            recipe_id: 0
        };
    });    
};
import { atom, selector, atomFamily } from "recoil";
import { RecipeService } from '../services/index';

export const recipeListSelector = selector({
    key: 'recipeListSelector',
    get: async ({ get }) => {
        try {
            const response = await RecipeService.List();
            return response;
        }catch(error) {
            throw error;
        }
    },
});

export const recipeListAtom = atom({
    key:'recipeListAtom',
    default: recipeListSelector
});

export const viewRecipeAtom = atomFamily({
    key:'viewRecipeAtom',
    default: (id) => RecipeService.Get(id)
});

export const ingredientListAtom = atomFamily({
    key:'ingredientListAtom',
    default: (id) => RecipeService.IngredientsList(id)
});

export const additionsListAtom = atomFamily({
    key:'additionsListAtom',
    default: (id) => RecipeService.AdditionList(id)
});

export const categoriesListAtom = atomFamily({
    key:'categoriesListAtom',
    default: (id) => RecipeService.CategoriesList(id)
});

export const instructionsListAtom = atomFamily({
    key:'instructionsListAtom',
    default: (id) => RecipeService.InstructionsList(id)
});


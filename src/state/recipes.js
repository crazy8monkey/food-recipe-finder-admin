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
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

export const recipeIngredientListAtom = atomFamily({
    key:'recipeIngredientListAtom',
    default: (id) => RecipeService.IngredientsList(id)
});

export const recipeCategoriesListAtom = atomFamily({
    key:'recipeCategoriesListAtom',
    default: (id) => RecipeService.CategoriesList(id)
});

export const recipeInstructionsListAtom = atomFamily({
    key:'recipeInstructionsListAtom',
    default: (id) => RecipeService.InstructionsList(id)
});

export const recipeDescriptionAtom = atomFamily({
    key:'recipeDescriptionAtom',
    default: (id) => RecipeService.Description(id)
});


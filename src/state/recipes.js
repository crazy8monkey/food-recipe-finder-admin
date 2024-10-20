import { atom, selector, atomFamily } from "recoil";
import { recipeList, retrieveRecipe, grabAssociatedRecipes, RecipeService } from '../services/index';


export const recipeListAtom = atom({
    key:'recipeListAtom',
    default: recipeList()
});

export const viewRecipeAtom = atomFamily({
    key:'viewRecipeAtom',
    default: (id) => retrieveRecipe(id)
});

export const recipeIngredientsAtom = atomFamily({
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

export const associatedRecipesAtom = atomFamily({
    key:'recipeDescriptionAtom',
    default: (id) => grabAssociatedRecipes(id)
})


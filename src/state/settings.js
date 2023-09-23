import { atom, selector, atomFamily } from "recoil";
import { CategoriesService } from '../services/index';

export const categoryListSelector = selector({
    key: 'categoryListSelector',
    get: async ({ get }) => {
        try {
            const response = await CategoriesService.List();
            return response;
        }catch(error) {
            throw error;
        }
    },
});


export const settingCategoriesListAtom = atom({
    key:'settingCategoriesListAtom',
    default: categoryListSelector
});

export const viewCategoryAtom = atomFamily({
    key:'viewCategoryAtom',
    default: (id) => CategoriesService.Get(id)
});

export const categoryIngredientsListAtom = atomFamily({
    key:'categoryIngredientsListAtom',
    default: (id) => CategoriesService.getIngredients(id)
});

export const categoryTasteListAtom = atomFamily({
    key:'categoryTasteListAtom',
    default: (id) => CategoriesService.getTasteList(id)
});


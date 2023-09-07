import { atom, selector } from "recoil";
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

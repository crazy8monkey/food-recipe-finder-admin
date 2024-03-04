import { atom, selector, atomFamily } from "recoil";
import { NutritionService } from '../services/index';


export const nutritionListSelector = selector({
    key: 'nutritionListSelector',
    get: async ({ get }) => {
        try {
            const response = await NutritionService.List();
            return response;
        }catch(error) {
            throw error;
        }
    },
});

export const ingredientListAtom = atom({
    key:'ingredientListAtom',
    default: nutritionListSelector
});

export const viewNutritionAtom = atomFamily({
    key:'viewNutritionAtom',
    default: (id) => NutritionService.Get(id)
});

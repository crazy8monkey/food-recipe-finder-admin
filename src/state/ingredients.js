import { atom, selector, atomFamily } from "recoil";
import { IngredientService } from '../services';


export const nutritionListSelector = selector({
    key: 'nutritionListSelector',
    get: async ({ get }) => {
        try {
            const response = await IngredientService.List();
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
    default: (id) => IngredientService.Get(id)
});


export const ingredientProducListAtom = atomFamily({
    key:'ingredientProducListAtom',
    default: (id) => IngredientService.Products(id)
});

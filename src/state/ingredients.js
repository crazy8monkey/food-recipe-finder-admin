import { atomFamily } from "recoil";
import { IngredientsService } from '../services/index';


export const ingredientListAtom = atomFamily({
    key:'ingredientListAtom',
    default: (id) => IngredientsService.List(id)
});

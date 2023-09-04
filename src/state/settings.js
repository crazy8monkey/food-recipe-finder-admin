import { atomFamily } from "recoil";
import { CategoriesService } from '../services/index';


export const settingCategoriesListAtom = atomFamily({
    key:'settingCategoriesListAtom',
    default: (id) => CategoriesService.List()
});

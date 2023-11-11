import { atom, selector, atomFamily} from "recoil";
import PagesService from '../services/pages.service';

export const pageListSelector = selector({
    key: 'pageListSelector',
    get: async ({ get }) => {
        try {
            const response = await PagesService.List();
            return response;
        }catch(error) {
            throw error;
        }
    }
});

export const pageListAtom = atom({
    key:'pageListAtom',
    default: pageListSelector
})

export const viewPageAtom = atomFamily({
    key:'viewPageAtom',
    default: (id) => PagesService.Get(id)
});
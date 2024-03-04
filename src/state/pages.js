import { atom, selector, atomFamily} from "recoil";
import { PageService } from '../services';

export const pageListSelector = selector({
    key: 'pageListSelector',
    get: async ({ get }) => {
        try {
            const response = await PageService.List();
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
    default: (id) => PageService.Get(id)
});
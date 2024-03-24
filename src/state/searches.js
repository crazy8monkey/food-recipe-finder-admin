import { atom, selector, atomFamily } from "recoil";
import SearchResultsService from '../services/search-results.service';

export const searchListSelector = selector({
    key: 'searchListSelector',
    get: async ({ get }) => {
        try {
            const response = await SearchResultsService.List();
            return response;
        }catch(error) {
            throw error;
        }
    }
});


export const searchListAtom = atom({
    key:'searchListAtom',
    default: searchListSelector
})

export const searchKeywordsListAtom = atom({
    key:'searchKeywordsListAtom',
    default: SearchResultsService.KeyWords()
});
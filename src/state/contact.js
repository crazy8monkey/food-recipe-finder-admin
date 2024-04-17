import { atom, selector, atomFamily } from "recoil";
import { ContactsService } from '../services';

export const contactListAtom = atom({
    key:'contactListAtom',
    default: ContactsService.List()
});
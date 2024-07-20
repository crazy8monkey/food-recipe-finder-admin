import { atom, selector, atomFamily } from "recoil";
import { BloggerService } from '../services';


export const bloggerListAdam = atom({
    key:'bloggerListAdam',
    default: BloggerService.List()
});


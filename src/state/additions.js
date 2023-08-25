import { atomFamily } from "recoil";
import { AdditionsService } from '../services/index';


export const additionsListAtom = atomFamily({
    key:'additionsListAtom',
    default: (id) => AdditionsService.List(id)
});

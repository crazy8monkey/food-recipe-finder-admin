import { atomFamily } from "recoil";
import { InstructionsService } from '../services/index';


export const instructionsListAtom = atomFamily({
    key:'instructionsListAtom',
    default: (id) => InstructionsService.List(id)
});

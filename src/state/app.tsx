import { atom } from "recoil";

export const appMessageState = atom({
    key: 'appMessageState', // unique ID (with respect to other atoms/selectors)
    default: '', // default value (aka initial value)
});


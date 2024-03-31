import { atom } from "recoil";
import SettingsService from '../services/settings.service';

export const settingNutritionListAtom = atom({
    key:'settingNutritionListAtom',
    default: SettingsService.List()
});
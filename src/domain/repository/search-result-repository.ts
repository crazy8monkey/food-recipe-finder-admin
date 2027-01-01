import { KeyWord } from "../model/key-word";

export interface ISearchResultRepository {
    getList(): Promise<KeyWord[]>;
    remove(id: string): Promise<void>;
}
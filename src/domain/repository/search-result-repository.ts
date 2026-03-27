import { KeyWord } from "../model/key-word";
import { SearchResult } from "../model/search-result";

export interface ISearchResultRepository {
    getList(): Promise<KeyWord[]>;
    remove(id: string): Promise<void>;
}
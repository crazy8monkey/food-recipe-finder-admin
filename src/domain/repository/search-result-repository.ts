import { KeyWord } from "../model/key-word";
import { SearchResult } from "../model/search-result";

export interface ISearchResultRepository {
    getList(): Promise<SearchResult[]>;
    remove(id: number): Promise<void>
    getKeyWords(): Promise<KeyWord[]>;
    removeKeyWord(id: number): Promise<void>
}
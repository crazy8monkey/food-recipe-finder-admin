import SearchResultClient from "../../api/search-result-client";
import { ISearchResultRepository } from "../repository/search-result-repository";
import { SearchResult } from "../model/search-result";
import { KeyWord } from "../model/key-word";

export default class SearchResultAdapter implements ISearchResultRepository {
    private api: SearchResultClient;
    
    constructor(api: SearchResultClient) {
        this.api = api;
    }
    
    async getList(): Promise<SearchResult[]> {
        return await this.api.getList();
    }

    async remove(id: number): Promise<void> {
        return await this.api.remove(id);
    }

    async getKeyWords(): Promise<KeyWord[]> {
        return await this.api.getKeyWords();
    }

    async removeKeyWord(id: number): Promise<void> {
        return await this.api.removeKeyWord(id);
    }

}
import { KeyWord } from "../domain/model/key-word";
import { SearchResult } from "../domain/model/search-result";
import BaseAPIClient from "./base-client";

export default class SearchResultClient extends BaseAPIClient<any> {
    constructor() {
        super('/search')
    }

    async getList(): Promise<SearchResult[]> {
        return await this.get<SearchResult[]>(``).then((response) => response.data);
    }

    async remove(id: number): Promise<void> {
        return await this.delete(`/${id}`);
    }

    async getKeyWords(): Promise<KeyWord[]> {
        return await this.get<KeyWord[]>('/keywords').then((response) => response.data);
    }

    async removeKeyWord(id: number): Promise<void> {
        return await this.delete(`/keywords/${id}`);
    }
    
}
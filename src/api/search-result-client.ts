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
    
}
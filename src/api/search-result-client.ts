import { KeyWord } from "../domain/model/key-word";
import { SearchResult } from "../domain/model/search-result";
import BaseAPIClient from "./base-client";

export default class SearchResultClient extends BaseAPIClient<any> {
    constructor() {
        super('/search')
    }

    async getList(): Promise<KeyWord[]> {
        return await this.get<KeyWord[]>(``).then((response) => response.data);
    }

    async remove(id: string): Promise<void> {
        return await this.delete(`/${id}`);
    }
}
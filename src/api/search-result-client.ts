import { ISearchResultRepository } from "../domain/repository/search-result-repository";
import { KeyWord } from "../domain/model/key-word";
import BaseAPIClient from "./base-client";

export default class SearchResultClient extends BaseAPIClient implements ISearchResultRepository {
    constructor() {
        super('/search')
    }

    async getList(): Promise<KeyWord[]> {
        return this.get<KeyWord[]>('');
    }

    async remove(id: string): Promise<void> {
        return this.delete(`/${id}`);
    }
}

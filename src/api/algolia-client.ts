import { IAlgoliaRepository } from "../domain/repository/algolia-repository";
import { AlgoliaIndex, AlgoliaResponse } from "../domain/model/algolia";
import BaseAPIClient from "./base-client";

export default class AlgoliaClient extends BaseAPIClient implements IAlgoliaRepository {
    constructor() {
        super('/algolia')
    }

    async importIndex(index: AlgoliaIndex): Promise<AlgoliaResponse> {
        return this.get<AlgoliaResponse>(`/${index}`);
    }

    async importSearchLogs(): Promise<unknown[]> {
        return this.get<unknown[]>('/logs');
    }
}

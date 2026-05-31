import AlgoliaClient from "../../api/algolia-client";
import { AlgoliaResponse } from "../model/algolia";
import { IAlgoliaRepository } from "../repository/algolia-repository";

export default class AlgoliaAdapter implements IAlgoliaRepository {
    private api: AlgoliaClient;

    constructor(api: AlgoliaClient) {
        this.api = api;
    }
    
    async ingredients(): Promise<AlgoliaResponse> {
        return this.api.ingredients();
    }
    
    async recipes(): Promise<AlgoliaResponse> {
        return this.api.recipes();
    }

    async categories(): Promise<AlgoliaResponse> {
        return this.api.categories();
    }

    async logs(): Promise<any> {
        return this.api.logs();
    }
}
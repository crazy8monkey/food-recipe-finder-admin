import { AlgoliaResponse } from "../domain/model/algolia";
import BaseAPIClient from "./base-client";

export default class AlgoliaClient extends BaseAPIClient<any> {
    constructor() {
        super('/algolia')
    }
    
    async ingredients(): Promise<AlgoliaResponse> {
        return await this.get<AlgoliaResponse>('/ingredients').then((response) => response.data);
    }

    async recipes(): Promise<AlgoliaResponse> {
        return await this.get<AlgoliaResponse>('/recipes').then((response) => response.data);
    }

    async categories(): Promise<AlgoliaResponse> {
        return await this.get<AlgoliaResponse>('/categories').then((response) => response.data);
    }

    async logs(): Promise<any> {
        return await this.get<any>('/logs').then((response) => response.data);
    }
}
import { AlgoliaResponse } from "../model/algolia";

export interface IAlgoliaRepository {
    ingredients(): Promise<AlgoliaResponse>;
    recipes(): Promise<AlgoliaResponse>;
    logs(): Promise<any>;
}
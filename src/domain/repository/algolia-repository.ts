import { AlgoliaResponse } from "../model/algolia";

export interface IAlgoliaRepository {
    ingredients(): Promise<AlgoliaResponse>;
    recipes(): Promise<AlgoliaResponse>;
    categories(): Promise<AlgoliaResponse>;
    logs(): Promise<any>;
}
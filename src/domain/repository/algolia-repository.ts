import { AlgoliaResponse } from "../model/algolia";

export interface IAlgoliaRepository {
    ingredients(): Promise<AlgoliaResponse>;
}
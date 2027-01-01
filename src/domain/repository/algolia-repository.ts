import { AlgoliaIndex, AlgoliaResponse } from "../model/algolia";

export interface IAlgoliaRepository {
    importIndex(index: AlgoliaIndex): Promise<AlgoliaResponse>;
    importSearchLogs(): Promise<unknown[]>;
}

import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { AlgoliaIndex, AlgoliaResponse } from '../../model/algolia';
import { IAlgoliaRepository } from '../../repository/algolia-repository';

export const useAlgoliaImport = (
    repository: IAlgoliaRepository
): UseMutationResult<AlgoliaResponse, Error, AlgoliaIndex> => {
    return useMutation({
        mutationFn: (index: AlgoliaIndex) => repository.importIndex(index)
    });
}

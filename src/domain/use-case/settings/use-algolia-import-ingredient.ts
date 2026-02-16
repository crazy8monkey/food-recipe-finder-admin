import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { IAlgoliaRepository } from '../../repository/algolia-repository';
import { AlgoliaResponse } from '../../model/algolia';

export const useAlgoliaImportIngredints = (
    repository: IAlgoliaRepository
): UseMutationResult<AlgoliaResponse, void, void, unknown> => {
    return useMutation({
        mutationFn:(): Promise<AlgoliaResponse> => repository.ingredients(),
    });
}


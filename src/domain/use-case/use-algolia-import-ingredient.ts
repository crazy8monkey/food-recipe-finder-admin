import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { IAlgoliaRepository } from '../repository/algolia-repository';

export const useAlgoliaImportIngredints = (
    repository: IAlgoliaRepository
): UseMutationResult<void, void, void, unknown> => {
    return useMutation({
        mutationFn:(): Promise<void> => repository.ingredients(),
    });
}


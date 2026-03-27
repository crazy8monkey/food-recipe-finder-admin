import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { IAlgoliaRepository } from '../../repository/algolia-repository';

export const useAlgoliaImportSearchLogs = (
    repository: IAlgoliaRepository
): UseMutationResult<any, void, void, unknown> => {
    return useMutation({
        mutationFn:(): Promise<any> => repository.logs(),
    });
}


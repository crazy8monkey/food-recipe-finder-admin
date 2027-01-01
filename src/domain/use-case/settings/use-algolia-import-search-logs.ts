import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { IAlgoliaRepository } from '../../repository/algolia-repository';

export const useAlgoliaImportSearchLogs = (
    repository: IAlgoliaRepository
): UseMutationResult<unknown[], Error, void> => {
    return useMutation({
        mutationFn: () => repository.importSearchLogs()
    });
}

import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { SearchResult } from '../model/search-result';
import { ISearchResultRepository } from '../repository/search-result-repository';

export const useRemoveSearchResult = (
    repository: ISearchResultRepository
): UseMutationResult<void, Error, number, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:number): Promise<void> => repository.remove(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(['search-results-list'], (oldData: SearchResult[]) => {
                return oldData.filter(item => item.id !== id);
            });
        },
    });
}


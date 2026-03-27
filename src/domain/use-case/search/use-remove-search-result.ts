import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { KeyWord } from '../../model/key-word';
import { ISearchResultRepository } from '../../repository/search-result-repository';

export const useRemoveSearchResult = (
    repository: ISearchResultRepository
): UseMutationResult<void, Error, string, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:string): Promise<void> => repository.remove(id),
        onSuccess: (data, id: string) => {
            queryClient.setQueryData(['search-results-list'], (oldData: KeyWord[]) => {
                return oldData.filter(item => item.search_id !== id);
            });
        },
    });
}


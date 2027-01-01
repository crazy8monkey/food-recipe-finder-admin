import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ISearchResultRepository } from '../../repository/search-result-repository';
import { KeyWord } from '../../model/key-word';
import { removeFromCachedList } from '../../services/cached-list';

export const useRemoveSearchResult = (
    repository: ISearchResultRepository
): UseMutationResult<void, Error, string> => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => repository.remove(id),
        onSuccess: (_, id) => removeFromCachedList<KeyWord>(queryClient, 'search-results-list', 'search_id', id)
    });
}

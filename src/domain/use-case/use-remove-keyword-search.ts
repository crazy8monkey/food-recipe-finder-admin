import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { KeyWord } from '../model/key-word';
import { ISearchResultRepository } from '../repository/search-result-repository';

export const useRemoveKeywordSearch = (
    repository: ISearchResultRepository
): UseMutationResult<void, Error, number, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:number): Promise<void> => repository.removeKeyWord(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(['key-words-list'], (oldData: KeyWord[]) => {
                return oldData.filter(item => item.id !== id);
            });
        },
    });
}


import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ISearchResultRepository } from '../repository/search-result-repository';
import { KeyWord } from '../model/key-word';

export const useGetKeyWords = (
    repository: ISearchResultRepository
): UseQueryResult<KeyWord[]> => {
    return useQuery({
        queryKey:['key-words-list'],
        queryFn:() => repository.getKeyWords(),
        staleTime: 1000
    })
}


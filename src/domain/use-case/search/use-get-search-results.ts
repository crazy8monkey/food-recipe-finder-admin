import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ISearchResultRepository } from '../../repository/search-result-repository';
import { KeyWord } from '../../model/key-word';

export const useGetSearchResults = (
    repository: ISearchResultRepository
): UseQueryResult<KeyWord[]> => {
    return useQuery({
        queryKey:['search-results-list'],
        queryFn:() => repository.getList(),
        staleTime: 1000
    })
}


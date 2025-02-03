import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ISearchResultRepository } from '../repository/search-result-repository';
import { SearchResult } from '../model/search-result';

export const useGetSearchResults = (
    repository: ISearchResultRepository
): UseQueryResult<SearchResult[]> => {
    return useQuery({
        queryKey:['search-results-list'],
        queryFn:() => repository.getList(),
        staleTime: 1000
    })
}


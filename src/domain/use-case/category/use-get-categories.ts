import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { Category } from '../../model/category';

export const useGetCategories = (
    repository: ICategoryRepository
): UseQueryResult<Category[]> => {
    return useQuery({
        queryKey:['category-list'],
        queryFn:() => repository.getCategories(),
        staleTime: 1000
    })
}


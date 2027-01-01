import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { Category } from '../../model/category';

export const useGetCategory = (
    repository: ICategoryRepository,
    id?: string
): UseQueryResult<Category> => {
    return useQuery({
        queryKey:['category', id],
        queryFn:() => repository.getCategory(id as string),
        enabled: !!id
    })
}

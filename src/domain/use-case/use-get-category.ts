import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ICategoryRepository } from '../repository/category-repository';
import { Category } from '../model/category';

export const useGetCategory = (
    repository: ICategoryRepository,
    id?: string
): UseQueryResult<Category | undefined> => {
    return useQuery({
        queryKey:['category', id],
        queryFn:() => {
            if(id) {
                return repository.getCategory(Number(id))
            }
        },
        enabled: !!id
    })
}


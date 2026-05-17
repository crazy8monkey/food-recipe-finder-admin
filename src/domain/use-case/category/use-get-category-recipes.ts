import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { Category } from '../../model/category';
import { Recipe } from '../../model/recipe';

export const useGetCategoryRecipes = (
    repository: ICategoryRepository,
    id?: string
): UseQueryResult<Recipe[]> => {
    return useQuery({
        queryKey:['category-recipes', id],
        queryFn:() => {
            if(id) {
                return repository.getRecipes(id)
            }
        },
        staleTime: 1000,
        enabled: !!id
    })
}


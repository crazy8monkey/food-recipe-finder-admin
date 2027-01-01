import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { Recipe } from '../../model/recipe';

export const useGetCategoryRecipes = (
    repository: ICategoryRepository,
    id?: string
): UseQueryResult<Recipe[]> => {
    return useQuery({
        queryKey:['category-recipes', id],
        queryFn:() => repository.getRecipes(id as string),
        staleTime: 1000,
        enabled: !!id
    })
}

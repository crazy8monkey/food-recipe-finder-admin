import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { Recipe } from "../model/recipe";
import { ICategoryRepository } from '../repository/category-repository';

export const useGetCategories = (
    repository: ICategoryRepository
): UseQueryResult<Recipe[]> => {
    return useQuery({
        queryKey:['category-list'],
        queryFn:() => repository.getCategories(),
        staleTime: 1000
    })
}


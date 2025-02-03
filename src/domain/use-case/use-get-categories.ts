import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { Recipe } from "../../data/model/recipe";
import { ICategoryRepository } from '../interface/category-repository.interface';

export const useGetCategories = (
    repository: ICategoryRepository
): UseQueryResult<Recipe[]> => {
    return useQuery({
        queryKey:['category-list'],
        queryFn:() => repository.getCategories(),
        staleTime: 1000
    })
}


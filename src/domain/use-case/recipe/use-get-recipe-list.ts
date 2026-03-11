import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { Recipe } from "../../model/recipe";
import { IRecipeRepository } from "../../repository/recipe-repository";

export const useGetRecipeList = (
    repository: IRecipeRepository
): UseQueryResult<Recipe[]> => {
    return useQuery({
        queryKey:['recipe-list'],
        queryFn:() => repository.getRecipes(),
        staleTime: 1000
    })
}


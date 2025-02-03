import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { Recipe } from "../../data/model/recipe";
import { IRecipeRepository } from "../interface/recipe-repository.interface";

export const useGetRecipeList = (
    repository: IRecipeRepository
): UseQueryResult<Recipe[]> => {
    return useQuery({
        queryKey:['recipe-list'],
        queryFn:() => repository.getRecipes(),
        staleTime: 1000
    })
}


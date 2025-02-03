import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { Recipe } from "../../data/model/recipe";
import { IRecipeRepository } from "../interface/recipe-repository.interface";

export const useGetRecipe = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Recipe> => {
    return useQuery({
        queryKey:['recipe', id],
        queryFn:() => repository.getRecipe(Number(id)),
        enabled: !!id,
        refetchOnWindowFocus: true,
        refetchInterval: 1000
    })
}


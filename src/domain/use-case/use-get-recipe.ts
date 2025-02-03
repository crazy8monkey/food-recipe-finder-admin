import { useNavigate } from "react-router-dom";
import { Login, TokenResponse } from "../../data/model/login";
import { ILoginRepository } from "../interface/login-repository.interface";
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


import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { IRecipeRepository } from "../repository/recipe-repository"
import { Ingredient } from "../model/recipe"

export const useGetRecipeIngredients = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Ingredient[]> => {
    return useQuery({
        queryKey:['recipe-ingredients', id],
        queryFn:() => repository.getIngredientsList(Number(id)),
        enabled: !!id
    })
}
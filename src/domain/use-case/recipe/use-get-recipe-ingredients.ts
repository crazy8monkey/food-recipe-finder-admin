import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { IRecipeRepository } from "../../repository/recipe-repository"
import { RecipeIngredient } from "../../model/recipe"

export const useGetRecipeIngredients = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<RecipeIngredient[]> => {
    return useQuery({
        queryKey:['recipe-ingredients', id],
        queryFn:() => repository.getIngredientsList(id as string),
        enabled: !!id
    })
}
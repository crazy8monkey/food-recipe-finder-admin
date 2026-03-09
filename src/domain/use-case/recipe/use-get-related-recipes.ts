import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { IRecipeRepository } from "../../repository/recipe-repository"
import { Recipe } from "../../model/recipe"

export const useGetRelatedRecipes = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Recipe[]> => {
    return useQuery({
        queryKey:['related-recipes', id],
        queryFn:() => repository.getRelatedRecipes(id as string),
        enabled: !!id
    })
}

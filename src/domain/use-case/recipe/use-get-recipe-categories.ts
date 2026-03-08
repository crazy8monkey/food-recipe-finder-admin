import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { IRecipeRepository } from "../../repository/recipe-repository"
import { Category } from "../../model/category"

export const useGetRecipeCategories = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Category[]> => {
    return useQuery({
        queryKey:['recipe-categories', id],
        queryFn:() => repository.getCategories(id as string),
        enabled: !!id
    })
}
import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { IRecipeRepository } from "../repository/recipe-repository"

export const useGetRecipeDescription = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<string> => {
    return useQuery({
        queryKey:['recipe-description', id],
        queryFn:() => repository.getDescription(Number(id)),
        enabled: !!id
    })
}
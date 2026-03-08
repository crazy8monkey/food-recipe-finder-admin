import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { IRecipeRepository } from "../../repository/recipe-repository"

export const useGetRecipeInstructions = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<string[]> => {
    return useQuery({
        queryKey:['recipe-instructions', id],
        queryFn:() => repository.getInstructions(id as string),
        enabled: !!id
    })
}

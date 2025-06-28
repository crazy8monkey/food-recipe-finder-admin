import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { IRequestRepository } from "../repository/requests-repository"
import { RecipeRequest } from "../model/recipe-request"

export const useGetRequests = (
    repository: IRequestRepository
): UseQueryResult<RecipeRequest[]> => {
    return useQuery({
        queryKey:['recipe-requests'],
        queryFn:() => repository.getRequests()
    })
}

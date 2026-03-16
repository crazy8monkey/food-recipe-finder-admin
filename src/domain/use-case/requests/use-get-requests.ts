import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { IRequestRepository } from "../../repository/requests-repository"
import { Recipe } from "../../model/recipe"

export const useGetRequests = (
    repository: IRequestRepository
): UseQueryResult<Recipe[]> => {
    return useQuery({
        queryKey:['recipe-requests'],
        queryFn:() => repository.getRequests()
    })
}

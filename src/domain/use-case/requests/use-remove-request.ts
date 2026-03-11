import { useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { IRequestRepository } from "../../repository/requests-repository";
import { RecipeRequest } from "../../model/recipe-request";

export const useRemoveRecipeRequest = (
    repository: IRequestRepository
): UseMutationResult<void, Error, number, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:number): Promise<void> => repository.removeRequest(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(['recipe-requests'], (oldData: RecipeRequest[]) => {
                return oldData.filter(item => item.id !== id);
            });
        },
    });
}
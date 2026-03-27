import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IRequestRepository } from '../../repository/requests-repository';
import { Recipe } from '../../model/recipe';

export const useSaveRecipeRequest = (
    repository: IRequestRepository
): UseMutationResult<void, Error, string, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(recipe_id:string): Promise<void> => repository.acceptRequest(recipe_id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(['recipe-requests'], (oldData: Recipe[]) => {
                return oldData.filter(item => item.recipe_id !== id);
            });
        },
    });
}


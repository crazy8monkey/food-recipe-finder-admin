import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IRequestRepository } from '../../repository/requests-repository';
import { Recipe } from '../../model/recipe';
import { removeFromCachedList } from '../../services/cached-list';

export const useSaveRecipeRequest = (
    repository: IRequestRepository
): UseMutationResult<void, Error, string> => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => repository.acceptRequest(id),
        onSuccess: (_, id) => removeFromCachedList<Recipe>(queryClient, 'recipe-requests', 'recipe_id', id)
    });
}

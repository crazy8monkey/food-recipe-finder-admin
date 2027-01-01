import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IRecipeRepository } from '../../repository/recipe-repository';
import { Recipe } from '../../model/recipe';
import { removeFromCachedList } from '../../services/cached-list';

export const useRemoveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, string> => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => repository.remove(id),
        onSuccess: (_, id) => removeFromCachedList<Recipe>(queryClient, 'recipe-list', 'recipe_id', id)
    });
}

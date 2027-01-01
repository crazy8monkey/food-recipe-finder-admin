import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../../repository/ingredient-repository';
import { Ingredient } from '../../model/ingredient';
import { removeFromCachedList } from '../../services/cached-list';

export const useRemoveIngredient = (
    repository: IIngredientRepository
): UseMutationResult<void, Error, string> => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => repository.remove(id),
        onSuccess: (_, id) => removeFromCachedList<Ingredient>(queryClient, 'ingredient-list', 'ingredient_id', id)
    });
}

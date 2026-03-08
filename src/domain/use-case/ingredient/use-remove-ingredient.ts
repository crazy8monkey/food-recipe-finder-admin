import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../../repository/ingredient-repository';
import { Ingredient } from '../../model/ingredient';

export const useRemoveIngredient = (
    repository: IIngredientRepository
): UseMutationResult<void, Error, string, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:string): Promise<void> => repository.remove(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(['ingredient-list'], (oldData: Ingredient[]) => {
                return oldData.filter(item => item.ingredient_id !== id);
            });
        },
    });
}


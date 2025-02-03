import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../repository/ingredient-repository';
import { Nutrition } from '../model/nutrition';

export const useRemoveNutrition = (
    repository: IIngredientRepository
): UseMutationResult<void, Error, number, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:number): Promise<void> => repository.remove(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(['ingredients-list'], (oldData: Nutrition[]) => {
                return oldData.filter(item => item.id !== id);
            });
        },
    });
}


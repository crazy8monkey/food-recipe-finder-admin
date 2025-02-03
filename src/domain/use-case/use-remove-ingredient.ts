import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../interface/ingredient-repository.interface';
import { Ingredient } from '../../data/model/ingredient';

export const useRemoveIngedient = (
    repository: IIngredientRepository
): UseMutationResult<void, Error, number, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:number): Promise<void> => repository.remove(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(['ingredients-list'], (oldData: Ingredient[]) => {
                return oldData.filter(item => item.id !== id);
            });
        },
    });
}


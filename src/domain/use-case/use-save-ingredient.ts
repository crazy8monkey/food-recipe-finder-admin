import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../repository/ingredient-repository';
import { Ingredient } from '../model/ingredient';

export const useSaveIngredient = (
    repository: IIngredientRepository
): UseMutationResult<Ingredient, Error, { id:number, data: Ingredient }, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:({ 
            id, data 
        }: { 
            id:number, data: Ingredient 
        }): Promise<Ingredient> => repository.updateItem(id, data),
        onSuccess: (id, data) => {
            queryClient.setQueryData(['ingredient', id], data)
        },
    });
}


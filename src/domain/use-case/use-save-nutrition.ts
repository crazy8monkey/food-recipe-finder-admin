import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../repository/ingredient-repository';
import { Nutrition } from '../model/nutrition';

export const useSaveNutrition = (
    repository: IIngredientRepository
): UseMutationResult<Nutrition, Error, { id:number, data: Nutrition }, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:({ 
            id, data 
        }: { 
            id:number, data: Nutrition 
        }): Promise<Nutrition> => repository.updateItem(id, data),
        onSuccess: (id, data) => {
            queryClient.setQueryData(['ingredient', id], data)
        },
    });
}


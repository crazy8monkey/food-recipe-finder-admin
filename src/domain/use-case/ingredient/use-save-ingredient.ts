import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../../repository/ingredient-repository';
import { Ingredient } from '../../model/ingredient';

export const useSaveIngredient = (
    repository: IIngredientRepository
): UseMutationResult<Ingredient| void, Error, Ingredient, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(data: Ingredient): Promise<Ingredient| void> => {
            if(data.id) {
                return repository.updateItem(data.id, data);                    
            } else {
                return repository.creatItem(data);
            }
        },
        onSuccess(data, variables) {
            if(variables.id) {
                queryClient.setQueryData(['ingredient', variables.id], variables)
            } else if (data?.id) {
                queryClient.setQueryData(['ingredient-list'], (oldData: Ingredient[]) => {
                    const newData = [...oldData];
                    newData.push({
                        id: data.id,
                        ...variables
                    })
                    return newData;
                });
            }
        }
    });
}


import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../../repository/ingredient-repository';
import { Ingredient } from '../../model/ingredient';

export const useSaveIngredient = (
    repository: IIngredientRepository
): UseMutationResult<Ingredient| void, Error, Ingredient, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(data: Ingredient): Promise<Ingredient| void> => {
            console.log("data => ", data)
            if(data.ingredient_id) {
                return repository.updateItem(data.ingredient_id, data);                    
            } else {
                return repository.creatItem(data);
            }
        },
        onSuccess(data, variables) {
            if(variables.ingredient_id) {
                queryClient.setQueryData(['ingredient', variables.ingredient_id], variables)
            } else if (data?.ingredient_id) {
                queryClient.setQueryData(['ingredient-list'], (oldData: Ingredient[]) => {
                    const newData = [...oldData];
                    newData.push({
                        ingredient_id: data.ingredient_id,
                        ...variables
                    })
                    return newData;
                });
            }
        }
    });
}


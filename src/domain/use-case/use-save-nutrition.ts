import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../repository/ingredient-repository';
import { Nutrition, SaveNutrition } from '../model/nutrition';

export const useSaveNutrition = (
    repository: IIngredientRepository
): UseMutationResult<Nutrition| void, Error, SaveNutrition, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(data: SaveNutrition): Promise<Nutrition| void> => {
            if(data.id) {
                return repository.updateItem(data.id, data.nutrition);                    
            } else {
                return repository.creatItem(data.nutrition);
            }
        },
        onSuccess(data, variables) {
            if(variables.id) {
                queryClient.setQueryData(['ingredient', variables.id], variables.nutrition)
            } else if (data?.id) {
                queryClient.setQueryData(['nutrition-list'], (oldData: Nutrition[]) => {
                    const newData = [...oldData];
                    newData.push({
                        id: data.id,
                        ...variables.nutrition
                    })
                    return newData;
                });
            }
        }
    });
}


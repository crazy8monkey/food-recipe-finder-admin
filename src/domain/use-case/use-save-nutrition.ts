import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../repository/ingredient-repository';
import { Nutrition, SaveNutrition } from '../model/nutrition';

export const useSaveNutrition = (
    repository: IIngredientRepository
): UseMutationResult<Nutrition| void, Error, SaveNutrition, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:async(data: SaveNutrition): Promise<Nutrition| void> => {
            if(data.id) {
                queryClient.setQueryData(['ingredient', data.id], data.nutrition)
                return await repository.updateItem(data.id, data.nutrition);                    
            } else {
                const response = await repository.creatItem(data.nutrition);
                const newNutrition = {
                    id: response.id,
                    ...data.nutrition
                }
                
                queryClient.setQueryData(['nutrition-list'], (oldData: Nutrition[]) => {
                    const newData = [...oldData];
                    newData.push(newNutrition)
                    return newData;
                });
            }
        },
    });
}


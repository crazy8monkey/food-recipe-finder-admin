import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IRecipeRepository } from '../../repository/recipe-repository';
import { Recipe } from '../../model/recipe';

export const useRemoveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, string, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:string): Promise<void> => repository.remove(id),
        onSuccess: (data, id) => {            
            queryClient.setQueryData(['recipe-list'], (oldData: Recipe[]) => {
                return oldData.filter(item => item.recipe_id !== id);
            });
        },
    
    });
}


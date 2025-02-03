import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IRecipeRepository } from "../interface/recipe-repository.interface";
import { Recipe } from '../../data/model/recipe';



export const useRemoveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, number, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:number): Promise<void> => repository.remove(id),
        onSuccess: (data, id) => {
            
            //queryClient.invalidateQueries("recipe-list");
            queryClient.setQueryData(['recipe-list'], (oldData: Recipe[]) => {
                return oldData.filter(item => item.id !== id);
            });
        },
    });
}


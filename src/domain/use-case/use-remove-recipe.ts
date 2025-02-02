import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { IRecipeRepository } from "../interface/recipe-repository.interface";

export const useRemoveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, number, unknown> => {
    return useMutation({
        mutationFn:(id:number): Promise<void> => repository.remove(id),
    });
}


import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { IRecipeRepository } from '../../repository/recipe-repository';
import { ImportRecipeResonse } from '../../model/recipe';

export interface ImportIngredients {
    id: number;
    ingredients: string;
}

export const useImportIngredients = (
    repository: IRecipeRepository
): UseMutationResult<any, Error, ImportIngredients, any> => {
    return useMutation({
        mutationFn:(data: ImportIngredients): Promise<ImportRecipeResonse> => {
            return repository.importIngredients(data.id, data.ingredients)
        }            
    });
};

import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { IRecipeRepository } from '../../repository/recipe-repository';
import { ImportIngredientsResponse } from '../../model/recipe';

interface ImportIngredients {
    id: string;
    ingredients: string;
}

export const useImportIngredients = (
    repository: IRecipeRepository
): UseMutationResult<ImportIngredientsResponse, Error, ImportIngredients> => {
    return useMutation({
        mutationFn: ({ id, ingredients }: ImportIngredients) => repository.importIngredients(id, ingredients)
    });
};

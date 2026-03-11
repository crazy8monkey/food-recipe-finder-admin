import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { Recipe, SaveRecipe } from '../../model/recipe';
import { IRecipeRepository } from '../../repository/recipe-repository';
import { useNavigate } from 'react-router-dom';

export const useSaveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, Recipe, unknown> => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (data: Recipe): Promise<void> => {
            if (data.recipe_id) {
                await repository.updateRecipe(data.recipe_id, data);
            } else {
                const newRecipe = await repository.newRecipe(data);
                if (!newRecipe) return;
                navigate(`/recipes/edit/${newRecipe.id}`);
            }
        },
    });
};

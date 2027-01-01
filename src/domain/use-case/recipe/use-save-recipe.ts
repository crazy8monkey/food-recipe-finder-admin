import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { SaveRecipe } from '../../model/recipe';
import { IRecipeRepository } from '../../repository/recipe-repository';

export const useSaveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, SaveRecipe> => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (data: SaveRecipe) => {
            if (data.recipe_id) {
                await repository.updateRecipe(data.recipe_id, data);
            } else {
                const created = await repository.newRecipe(data);
                navigate(`/recipes/edit/${created.id}`);
            }
        }
    });
};

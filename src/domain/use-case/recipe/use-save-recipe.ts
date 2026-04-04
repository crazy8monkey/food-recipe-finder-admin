import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { SaveRecipe } from '../../model/recipe';
import { IRecipeRepository } from '../../repository/recipe-repository';
import { useNavigate } from 'react-router-dom';

export const useSaveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, SaveRecipe, unknown> => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (data: SaveRecipe): Promise<void> => {
            console.log("saved data => ", data);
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

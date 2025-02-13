import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { SaveRecipe } from '../model/recipe';
import { IRecipeRepository } from '../repository/recipe-repository';
import { useNavigate } from 'react-router-dom';

export const useSaveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, SaveRecipe, unknown> => {
    const navigate = useNavigate();
    return useMutation({
        mutationFn:async(data: SaveRecipe): Promise<void> => {
            if(data.id) {
                await repository.updateRecipe(data.id, data.recipe);
                await repository.updateCategories(data.id, data.categorIds);
                await repository.updateDescription(data.id, {text: data.description});
                await repository.updateIngredients(data.id, data.ingredients);
                await repository.updateInstructions(data.id, data.instructions);
                await repository.updatedRelatedRecipes(data.id, data.relatedRecipes);
            } else {
                const newRecipe = await repository.newRecipe(data.recipe);
                if(newRecipe) {
                    //need to update logic here
                    if(data.categorIds) {
                        await repository.updateCategories(newRecipe.id, data.categorIds);
                    }
                    if(data.description !== '') {
                        await repository.updateDescription(newRecipe.id, {text: data.description});
                    }
                    if(data.ingredients.length > 0) {
                        await repository.updateIngredients(newRecipe.id, data.ingredients);
                    }
                    if(data.instructions.length > 0) {
                        await repository.updateInstructions(newRecipe.id, data.instructions);
                    }
                    if(data.relatedRecipes.length > 0) {
                        await repository.updatedRelatedRecipes(newRecipe.id, data.relatedRecipes);
                    }
                    navigate(`/recipes/edit/${newRecipe.id}`);
                }
            }
        },
    });
}

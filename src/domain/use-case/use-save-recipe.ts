import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { SaveRecipe } from '../model/recipe';
import { IRecipeRepository } from '../repository/recipe-repository';

export const useSaveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, SaveRecipe, unknown> => {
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
                const newRecipeResponse = await repository.newRecipe(data.recipe);
                if(newRecipeResponse) {
                    //need to update logic here
                    if(data.ingredients) {
                        await repository.updateIngredients(newRecipeResponse.id, data.ingredients);
                    }
                }
            }
        },
    });
}

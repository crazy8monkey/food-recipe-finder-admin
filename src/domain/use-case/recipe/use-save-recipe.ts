import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { SaveRecipe } from '../../model/recipe';
import { IRecipeRepository } from '../../repository/recipe-repository';
import { useNavigate } from 'react-router-dom';

export const useSaveRecipe = (
    repository: IRecipeRepository
): UseMutationResult<void, Error, SaveRecipe, unknown> => {
    const navigate = useNavigate();

    const updateAssociations = async (
        recipeId: string,
        {
            categorIds = [],
            ingredients = [],
            instructions = [],
            relatedRecipes = [],
        }: SaveRecipe
    ) => {
        const tasks: Promise<void>[] = [];

        if (categorIds.length > 0) {
            tasks.push(repository.updateCategories(recipeId, categorIds));
        }
        if (ingredients.length > 0) {
            tasks.push(repository.updateIngredients(recipeId, ingredients));
        }
        if (instructions.length > 0) {
            tasks.push(repository.updateInstructions(recipeId, instructions));
        }
        if (relatedRecipes.length > 0) {
            tasks.push(repository.updatedRelatedRecipes(recipeId, relatedRecipes));
        }

        await Promise.all(tasks);
    };

    return useMutation({
        mutationFn: async (data: SaveRecipe): Promise<void> => {
            const { id, recipe } = data;
            console.log("data => ", data);
            
            if (id) {
                await repository.updateRecipe(id, recipe);
                await updateAssociations(id, data);
            } else {
                const newRecipe = await repository.newRecipe(recipe);
                if (!newRecipe) return;
                await updateAssociations(newRecipe.id, data);
                navigate(`/recipes/edit/${newRecipe.id}`);
            }
        },
    });
};

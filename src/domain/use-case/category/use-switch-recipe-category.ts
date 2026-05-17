import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { SwitchCategory } from '../../model/category';
import { Recipe } from '../../model/recipe';

export const useSwitchRecipeCategory = (
    repository: ICategoryRepository,
    category_id: string
): UseMutationResult<Recipe | null, Error, SwitchCategory, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(data: SwitchCategory): Promise<Recipe> => {
            return repository.switchRecipe(category_id, {
                recipe_id: data.recipe_id,
                category_id: data.category_id
            })            
        },
        onSuccess(data, variables) {
            queryClient.setQueryData(['category-recipes', category_id], (oldData: Recipe[]) => {
                return oldData.filter(recipe => recipe.recipe_id !== variables.recipe_id);
            });
        }
    });
}


import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { Category, SwitchCategory } from '../../model/category';
import { Recipe } from '../../model/recipe';

export const useSwitchRecipeCategory = (
    repository: ICategoryRepository
): UseMutationResult<Category | null, Error, SwitchCategory, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(data: SwitchCategory): Promise<Recipe> => {
            return repository.switchRecipe(data.current_category, data)            
        },
        onSuccess(data, variables) {
            queryClient.setQueryData(['category-recipes', variables.current_category], (oldData: Recipe[]) => {
                return oldData.filter(recipe => recipe.recipe_id !== variables.recipe_id);
            });
        }
    });
}


import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { SwitchCategory } from '../../model/category';
import { Recipe } from '../../model/recipe';

export const useSwitchRecipeCategory = (
    repository: ICategoryRepository,
    category_id: string
): UseMutationResult<Recipe, Error, SwitchCategory> => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: SwitchCategory) => repository.switchRecipe(category_id, data),
        onSuccess: (_, { recipe_id }) => {
            queryClient.setQueryData<Recipe[]>(['category-recipes', category_id], (recipes) =>
                recipes?.filter((recipe) => recipe.recipe_id !== recipe_id)
            );
        }
    });
}

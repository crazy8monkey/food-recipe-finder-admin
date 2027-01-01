import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IIngredientRepository } from '../../repository/ingredient-repository';
import { Ingredient, SaveIngredient } from '../../model/ingredient';
import { addToCachedList } from '../../services/cached-list';

export const useSaveIngredient = (
    repository: IIngredientRepository
): UseMutationResult<Ingredient, Error, SaveIngredient> => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: SaveIngredient) => {
            return data.ingredient_id
                ? repository.updateItem(data.ingredient_id, data)
                : repository.createItem(data);
        },
        onSuccess: (saved, data) => {
            if (data.ingredient_id) {
                // Updating returns no body
                queryClient.setQueryData(['ingredient', data.ingredient_id], data);
            } else if (saved) {
                addToCachedList<Ingredient>(queryClient, 'ingredient-list', saved);
            }
        }
    });
}

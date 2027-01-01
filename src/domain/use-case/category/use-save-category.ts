import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { Category, SaveCategory } from '../../model/category';
import { addToCachedList } from '../../services/cached-list';

export const useSaveCategory = (
    repository: ICategoryRepository
): UseMutationResult<Category, Error, SaveCategory> => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, category }: SaveCategory) => {
            return id ? repository.updateCategory(id, category) : repository.createCategory(category);
        },
        onSuccess: (saved, { id, category }) => {
            if (id) {
                // Updating returns no body
                queryClient.setQueryData<Category>(['category', id], { category_id: id, ...category });
            } else if (saved) {
                addToCachedList<Category>(queryClient, 'category-list', { recipe_count: 0, ...saved });
            }
        }
    });
}

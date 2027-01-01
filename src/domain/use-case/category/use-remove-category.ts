import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { Category } from '../../model/category';
import { removeFromCachedList } from '../../services/cached-list';

export const useRemoveCategory = (
    repository: ICategoryRepository
): UseMutationResult<void, Error, string> => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => repository.removeCategory(id),
        onSuccess: (_, id) => removeFromCachedList<Category>(queryClient, 'category-list', 'category_id', id)
    });
}

import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ICategoryRepository } from '../../repository/category-repository';
import { Category } from '../../model/category';

export const useRemoveCategory = (
    repository: ICategoryRepository
): UseMutationResult<void, Error, string, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:string): Promise<void> => repository.removeCategory(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(['category-list'], (oldData: Category[]) => {
                return oldData.filter(item => item.category_id !== id);
            });
        },
    });
}


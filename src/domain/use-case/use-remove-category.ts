import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ICategoryRepository } from '../interface/category-repository.interface';
import { Category } from '../../data/model/category';

export const useRemoveCategory = (
    repository: ICategoryRepository
): UseMutationResult<void, Error, number, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id:number): Promise<void> => repository.removeCategory(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(['category-list'], (oldData: Category[]) => {
                return oldData.filter(item => item.id !== id);
            });
        },
    });
}


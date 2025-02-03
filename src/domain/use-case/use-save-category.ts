import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ICategoryRepository } from '../repository/category-repository';
import { Category } from '../model/category';

export const useSaveCategory = (
    repository: ICategoryRepository
): UseMutationResult<Category, Error, { id:number, data: Category }, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:({ 
            id, data 
        }: { 
            id:number, data: Category 
        }): Promise<Category> => repository.updateCategory(id, data),
        onSuccess: (id, data) => {
            queryClient.setQueryData(['category', id], data)
        },
    });
}


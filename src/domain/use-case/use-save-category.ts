import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ICategoryRepository } from '../repository/category-repository';
import { Category, SaveCategory } from '../model/category';

export const useSaveCategory = (
    repository: ICategoryRepository
): UseMutationResult<Category | null, Error, SaveCategory, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(data: SaveCategory): Promise<Category | null> => {
            if(data.id) {
                return repository.updateCategory(data.id, data.category)
            } else {
                return repository.createCategory(data.category)
            }            
        },
        onSuccess(data, variables) {
            console.log("on success => ", data, variables);
            if(variables.id) {
                queryClient.setQueryData(['category', variables.id], variables.category)
            } else {
                queryClient.setQueryData(['category-list'], (oldData: Category[]) => {
                    const newData = [...oldData];
                    newData.push({
                        id: variables.id,
                        ...variables.category
                    })
                    return newData;
                });
            }
        }
    });
}


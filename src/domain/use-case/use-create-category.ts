import { useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { ICategoryRepository } from "../repository/category-repository";
import { Category } from "../model/category";

export const useCreateCategory = (
    repository: ICategoryRepository
): UseMutationResult<Category, Error, Category, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(data:Category): Promise<Category> => repository.createCategory(data),
        onSuccess: (id, data) => {
            const newCategory = {
                id: id.id,
                ...data
            }
            queryClient.setQueryData(['category-list'], (oldData: Category[]) => {
                const newData = [...oldData];
                newData.push(newCategory)
                return newData;
            });
        },
    });
}
import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IBlogRepository } from '../../repository/blog-repository';
import { Blog } from '../../model/blog';

export const useRemoveBlogPost = (
    repository: IBlogRepository
): UseMutationResult<void, Error, string, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(slug:string): Promise<void> => repository.removePost(slug),
        onSuccess: (data, slug) => {
            queryClient.setQueryData(['blog-list'], (oldData: Blog[]) => {
                return oldData.filter(item => item.slug !== slug);
            });
        },
    });
}


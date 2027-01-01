import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IBlogRepository } from '../../repository/blog-repository';
import { Blog } from '../../model/blog';
import { removeFromCachedList } from '../../services/cached-list';

export const useRemoveBlogPost = (
    repository: IBlogRepository
): UseMutationResult<void, Error, string> => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (slug: string) => repository.removePost(slug),
        onSuccess: (_, slug) => removeFromCachedList<Blog>(queryClient, 'blog-list', 'slug', slug)
    });
}

import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IBlogRepository } from '../../repository/blog-repository';
import { Blog } from '../../model/blog';

export const useGetBlogPost = (
    repository: IBlogRepository,
    id?: string
): UseQueryResult<Blog> => {
    return useQuery({
        queryKey:['blog-post', id],
        queryFn:() => {
            if(id) {
                return repository.getPost(id)
            }
        },
        staleTime: 1000,
        enabled: !!id
    })
}


import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IBlogRepository } from '../../repository/blog-repository';
import { Blog } from '../../model/blog';

export const useGetBlogPosts = (
    repository: IBlogRepository
): UseQueryResult<Blog[]> => {
    return useQuery({
        queryKey:['blog-list'],
        queryFn:() => repository.getPosts(),
        staleTime: 1000
    })
}


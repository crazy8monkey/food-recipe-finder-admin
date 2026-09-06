import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { IBlogRepository } from "../../repository/blog-repository";
import { Blog } from "../../model/blog";
import { useNavigate } from "react-router-dom";

export const useSaveBlogPost = (
    repository: IBlogRepository
): UseMutationResult<void, Error, Blog, unknown> => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (data: Blog): Promise<void> => {
            if (data.slug) {
                await repository.updatePost(data.slug, data);
            } else {
                const newBlogPost = await repository.newPost(data);
                if (!newBlogPost) return;
                navigate(`/blog/edit/${newBlogPost.blogger_id}`);
            }
        },
        
    });
};

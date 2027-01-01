import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { IBlogRepository } from "../../repository/blog-repository";
import { SaveBlog } from "../../model/blog";

interface SaveBlogVariables {
    id?: string;
    post: SaveBlog;
}

export const useSaveBlogPost = (
    repository: IBlogRepository
): UseMutationResult<void, Error, SaveBlogVariables> => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async ({ id, post }: SaveBlogVariables) => {
            if (id) {
                await repository.updatePost(id, post);
            } else {
                const created = await repository.newPost(post);
                navigate(`/blog/edit/${created.blogger_id}`);
            }
        }
    });
};

import { act, waitFor } from "@testing-library/react";
import { renderUseCase } from "../../../../test/render-hook";
import { IBlogRepository } from "../../../repository/blog-repository";
import { useGetBlogPost } from "../use-get-blog-post";
import { useGetBlogPosts } from "../use-get-blog-posts";
import { useRemoveBlogPost } from "../use-remove-blog-post";
import { useSaveBlogPost } from "../use-save-blog-post";

const fakeRepository = (methods: Partial<IBlogRepository>) => methods as IBlogRepository;

const post = { title: "Hi", description: "", text: "", visible: true };

it("useGetBlogPosts loads the list", async () => {
    const getPosts = jest.fn().mockResolvedValue([]);
    const { result } = renderUseCase(() => useGetBlogPosts(fakeRepository({ getPosts })));

    await waitFor(() => expect(result.current.data).toEqual([]));
});

it("useGetBlogPost loads by id, and waits until there is one", async () => {
    const getPost = jest.fn().mockResolvedValue({ name: "Loaded" });
    const { result } = renderUseCase(() => useGetBlogPost(fakeRepository({ getPost }), "1"));
    await waitFor(() => expect(result.current.data).toEqual({ name: "Loaded" }));
    expect(getPost).toHaveBeenCalledWith("1");

    getPost.mockClear();
    const { result: withoutId } = renderUseCase(() => useGetBlogPost(fakeRepository({ getPost }), undefined));
    expect(withoutId.current.fetchStatus).toBe("idle");
    expect(getPost).not.toHaveBeenCalled();
});

it("useRemoveBlogPost takes the removed item off the cached list", async () => {
    const removePost = jest.fn().mockResolvedValue(undefined);
    const { result, cache } = renderUseCase(
        () => useRemoveBlogPost(fakeRepository({ removePost })),
        { "blog-list": [{ slug: "1" }, { slug: "2" }] }
    );

    await act(() => result.current.mutateAsync("1"));

    expect(removePost).toHaveBeenCalledWith("1");
    expect(cache("blog-list")).toEqual([{ slug: "2" }]);
});

describe("useSaveBlogPost", () => {
    it("creates a new post and opens it", async () => {
        const newPost = jest.fn().mockResolvedValue({ blogger_id: "b1" });
        const { result, path } = renderUseCase(() => useSaveBlogPost(fakeRepository({ newPost })));

        await act(() => result.current.mutateAsync({ post }));

        expect(newPost).toHaveBeenCalledWith(post);
        expect(path()).toBe("/blog/edit/b1");
    });

    it("updates an existing post and stays on the page", async () => {
        const updatePost = jest.fn().mockResolvedValue({});
        const { result, path } = renderUseCase(() => useSaveBlogPost(fakeRepository({ updatePost })));

        await act(() => result.current.mutateAsync({ id: "b1", post }));

        expect(updatePost).toHaveBeenCalledWith("b1", post);
        expect(path()).toBe("/");
    });
});

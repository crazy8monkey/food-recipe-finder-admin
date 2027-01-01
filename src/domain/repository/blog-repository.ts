import { Blog, SaveBlog } from "../model/blog";

export interface IBlogRepository {
    getPosts(): Promise<Blog[]>;
    getPost(slug: string): Promise<Blog>;
    newPost(post: SaveBlog): Promise<Blog>;
    updatePost(slug:string, post: SaveBlog): Promise<Blog>;
    removePost(slug:string): Promise<void>;
}
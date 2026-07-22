import { Blog } from "../model/blog";

export interface IBlogRepository {
    getPosts(): Promise<Blog[]>;
    getPost(slug: string): Promise<Blog>;
    newPost(post: Blog): Promise<Blog>;
    updatePost(slug:string, post: Blog): Promise<Blog>;
    removePost(slug:string): Promise<void>;
}
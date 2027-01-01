import { IBlogRepository } from "../domain/repository/blog-repository";
import { Blog, SaveBlog } from "../domain/model/blog";
import BaseAPIClient from "./base-client";

export default class BlogClient extends BaseAPIClient implements IBlogRepository {
    constructor() {
        super('/blog')
    }

    async getPosts(): Promise<Blog[]> {
        return this.get<Blog[]>('');
    }

    async getPost(id: string): Promise<Blog> {
        return this.get<Blog>(`/${id}`);
    }

    async newPost(post: SaveBlog): Promise<Blog> {
        return this.post<Blog>('', post);
    }

    async updatePost(slug: string, post: SaveBlog): Promise<Blog> {
        return this.put<Blog>(`/${slug}`, post);
    }

    async removePost(slug: string): Promise<void> {
        return this.delete(`/${slug}`);
    }
}

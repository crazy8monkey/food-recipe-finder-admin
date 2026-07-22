import BlogClient from "../../api/blog-client";
import { Blog } from "../model/blog";
import { IBlogRepository } from "../repository/blog-repository";

export default class BlogAdapter implements IBlogRepository {
    private api: BlogClient;

    constructor(api: BlogClient) {
        this.api = api;
    }
    
    async getPosts(): Promise<Blog[]> {
        return await this.api.getPosts();
    }

    async getPost(slug: string): Promise<Blog> {
        return await this.api.getPost(slug);
    }

    async newPost(post: Blog): Promise<Blog> {
        return await this.api.newPost(post);
    }

    async updatePost(slug: string, post: Blog): Promise<Blog> {
        return await this.api.updatePost(slug, post);
    }

    async removePost(slug: string): Promise<void> {
        return await this.api.removePost(slug);
    }
}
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
    
}
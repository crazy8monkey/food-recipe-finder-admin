import { Blog } from "../domain/model/blog";
import BaseAPIClient from "./base-client";

export default class BlogClient extends BaseAPIClient<any> {
    constructor() {
        super('/blog')
    }
    
    async getPosts(): Promise<Blog[]> {
        return await this.get<Blog[]>('').then((response) => response.data);
    }

    async getPost(slug: string): Promise<Blog> {
        return await this.get<Blog>(`/${slug}`).then((response) => response.data);
    }

    async newPost(post: Blog): Promise<Blog> {
        return await this.post<Blog>('', post).then((response) => response.data);
    }

    async updatePost(slug:string, post: Blog): Promise<Blog> {
        return await this.put<Blog>(`/${slug}`, post).then((response) => response.data);
    }

    async removePost(slug:string): Promise<void> {
        return await this.delete(`/${slug}`);
    }

}
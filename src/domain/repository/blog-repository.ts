import { Blog } from "../model/blog";

export interface IBlogRepository {
    getPosts(): Promise<Blog[]>;
}
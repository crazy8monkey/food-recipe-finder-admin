import { mockApi, requestsTo } from "../../test/fake-api";
import BlogClient from "../blog-client";

const client = new BlogClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["getPosts", () => client.getPosts(), "GET /blog", undefined],
    ["getPost", () => client.getPost("b1"), "GET /blog/b1", undefined],
    ["newPost", () => client.newPost({ title: "Hi", description: "", text: "", visible: true }), "POST /blog", { title: "Hi", description: "", text: "", visible: true }],
    ["updatePost", () => client.updatePost("b1", { title: "Hi", description: "", text: "", visible: true }), "PUT /blog/b1", { title: "Hi", description: "", text: "", visible: true }],
    ["removePost", () => client.removePost("hi"), "DELETE /blog/hi", undefined]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    const result = await call();

    // Deleting has nothing to return
    expect(result).toEqual(route.startsWith("DELETE") ? undefined : reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

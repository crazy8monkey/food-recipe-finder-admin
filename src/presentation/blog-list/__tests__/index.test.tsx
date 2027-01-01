import { screen } from "@testing-library/react";
import { mockApi } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";
import { testRemovingRows } from "../../../test/test-removing-rows";

testRemovingRows({
    page: "/blog",
    list: "GET /blog",
    row: { blogger_id: "b1", slug: "hello", title: "Hello", visible: true },
    name: "Hello",
    button: "delete",
    remove: "DELETE /blog/hello",
    success: "Blog Post Removed",
    failure: "Unable to remove blog post"
});

it("links to the post and marks it when visible", async () => {
    mockApi("GET /blog", {
        data: [
            { blogger_id: "b1", slug: "hello", title: "Hello", visible: true },
            { blogger_id: "b2", slug: "draft", title: "Draft", visible: false }
        ]
    });
    renderApp("/blog");

    expect(await screen.findByRole("link", { name: "Hello" })).toHaveAttribute("href", "/blog/edit/b1");
    expect(screen.getAllByTestId("VisibilityIcon")).toHaveLength(1);
});

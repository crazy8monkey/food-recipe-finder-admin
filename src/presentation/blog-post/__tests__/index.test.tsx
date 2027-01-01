import { screen, waitFor } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

// CKEditor needs a real browser, so a textarea takes its place
jest.mock("ckeditor5", () => ({}), { virtual: true });
jest.mock("ckeditor5/ckeditor5.css", () => ({}), { virtual: true });
jest.mock("@ckeditor/ckeditor5-react", () => ({
    CKEditor: ({ data, onChange }: { data: string; onChange: (event: unknown, editor: { getData: () => string }) => void }) => (
        <textarea aria-label="Post Content" value={data} onChange={(evt) => onChange(evt, { getData: () => evt.target.value })} />
    )
}), { virtual: true });

describe("blog post", () => {
    const post = { blogger_id: "b1", slug: "hello", title: "Hello", description: "Hi", text: "<p>Hey</p>", visible: false };

    it("adds a post and opens it", async () => {
        mockApi("POST /blog", { status: 201, data: post });
        mockApi("GET /blog/b1", { data: post });
        const { user, path } = renderApp("/blog/add");

        await user.type(await screen.findByLabelText("Post"), "Hello");
        await user.type(screen.getByLabelText("Post Description"), "Hi");
        await user.type(screen.getByLabelText("Post Content"), "Hey");
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Blog Added")).toBeInTheDocument();
        await waitFor(() => expect(path()).toBe("/blog/edit/b1"));
        expect(requestsTo("POST /blog")[0].body).toEqual({ title: "Hello", description: "Hi", text: "Hey", visible: false });
    });

    it("updates a post", async () => {
        mockApi("GET /blog/b1", { data: post });
        mockApi("PUT /blog/b1", { data: post });
        const { user } = renderApp("/blog/edit/b1");
        await waitFor(() => expect(screen.getByLabelText("Post")).toHaveValue("Hello"));

        await user.click(screen.getByRole("checkbox"));
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Blog Updated")).toBeInTheDocument();
        expect(requestsTo("PUT /blog/b1")[0].body).toMatchObject({ title: "Hello", visible: true });
    });
});

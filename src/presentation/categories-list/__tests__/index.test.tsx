import { screen } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";
import { testRemovingRows } from "../../../test/test-removing-rows";

testRemovingRows({
    page: "/categories",
    list: "GET /categories",
    row: { category_id: "c1", name: "Dinner", recipe_count: 4 },
    name: "Dinner",
    button: "Delete Dinner",
    remove: "DELETE /categories/c1",
    success: "Category Removed",
    failure: "Unable to remove category"
});

describe("adding a category", () => {
    it("adds a category with the id from the API", async () => {
        mockApi("GET /categories", { data: [] });
        mockApi("POST /categories", { status: 201, data: { category_id: "c9", name: "Lunch" } });
        const { user } = renderApp("/categories");
        await screen.findByText("No data available.");

        await user.type(screen.getByLabelText("New Category"), "Lunch");
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByRole("link", { name: "Lunch" })).toHaveAttribute("href", "/categories/c9");
        expect(screen.getByLabelText("New Category")).toHaveValue("");
        expect(requestsTo("POST /categories")[0].body).toEqual({ name: "Lunch" });
    });

    it("keeps what was typed and shows the API's message when adding fails", async () => {
        mockApi("GET /categories", { data: [] });
        mockApi("POST /categories", { status: 409, data: { detail: "Name already exists" } });
        const { user } = renderApp("/categories");

        await user.type(screen.getByLabelText("New Category"), "Lunch");
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Name already exists")).toBeInTheDocument();
        expect(screen.getByLabelText("New Category")).toHaveValue("Lunch");
    });

    it("leaves the list alone when the API doesn't return the new category", async () => {
        mockApi("GET /categories", { data: [] });
        mockApi("POST /categories", { status: 201, data: null });
        const { user } = renderApp("/categories");
        await screen.findByText("No data available.");

        await user.type(screen.getByLabelText("New Category"), "Lunch");
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Category Added")).toBeInTheDocument();
        expect(screen.getByText("No data available.")).toBeInTheDocument();
    });
});

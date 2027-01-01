import { screen, waitFor } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

describe("category", () => {
    const soup = { recipe_id: "r1", name: "Soup", url: "https://soup.test" };

    beforeEach(() => {
        mockApi("GET /categories/c1", { data: { category_id: "c1", name: "Dinner" } });
        mockApi("GET /categories", { data: [{ category_id: "c1", name: "Dinner" }, { category_id: "c2", name: "Lunch" }] });
        mockApi("GET /categories/c1/recipes", { data: [soup] });
    });

    it("renames the category", async () => {
        mockApi("PUT /categories/c1");
        const { user } = renderApp("/categories/c1");

        await user.type(await screen.findByLabelText("Category Name"), "s");
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Category Updated")).toBeInTheDocument();
        expect(requestsTo("PUT /categories/c1")[0].body).toEqual({ name: "Dinners" });
    });

    it("moves a recipe to another category", async () => {
        mockApi("PUT /categories/c1/recipes", { data: soup });
        const { user } = renderApp("/categories/c1");
        await user.click(screen.getByRole("tab", { name: "Recipes" }));
        expect(await screen.findByRole("button", { name: "Switch" })).toBeDisabled();

        await user.click(screen.getByLabelText("Change Category"));
        expect(screen.getAllByRole("option")).toHaveLength(1);
        await user.click(screen.getByRole("option", { name: "Lunch" }));
        // Opening it again marks the picked category
        await user.click(screen.getByLabelText("Change Category"));
        expect(screen.getByRole("option", { name: "Lunch" })).toHaveAttribute("aria-selected", "true");
        await user.click(screen.getByRole("button", { name: "Switch" }));

        await waitFor(() => expect(screen.queryByText("https://soup.test")).not.toBeInTheDocument());
        expect(requestsTo("PUT /categories/c1/recipes")[0].body).toEqual({ recipe_id: "r1", category_id: "c2" });
    });

    it("says when it can't be loaded", async () => {
        mockApi("GET /categories/c1", { status: 500 });
        mockApi("GET /categories/c1/recipes", { status: 500 });
        const { user } = renderApp("/categories/c1");

        expect(await screen.findByText("There is some problem!")).toBeInTheDocument();
        await user.click(screen.getByRole("tab", { name: "Recipes" }));
        expect(await screen.findByText("There is some problem!")).toBeInTheDocument();
    });
});

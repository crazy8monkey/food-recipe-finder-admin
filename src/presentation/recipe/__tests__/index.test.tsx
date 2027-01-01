import { screen, waitFor } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

const salt = { ingredient_id: "i1", name: "Salt", affiliate_link: "" };
const seaSalt = { ingredient_id: "i2", name: "Sea Salt", affiliate_link: "" };
const saltedNuts = { ingredient_id: "i3", name: "Salted Nuts", affiliate_link: "" };
const dinner = { category_id: "c1", name: "Dinner" };
const lunch = { category_id: "c2", name: "Lunch" };

const soup = {
    recipe_id: "r1", name: "Soup", url: "https://soup.test", visible: false, image: null, attribution: "Jo",
    categories: [dinner], ingredients: [{ ingredient_id: "i1", name: "Salt" }]
};

beforeEach(() => {
    mockApi("GET /ingredient", { data: [seaSalt, saltedNuts, salt] });
    mockApi("GET /categories", { data: [dinner, lunch] });
});

const search = () => screen.getByLabelText("Find an ingredient");

describe("adding a recipe", () => {
    it("saves it and opens the edit page", async () => {
        mockApi("POST /recipes", { status: 201, data: { id: "r1" } });
        mockApi("GET /recipes/r1", { data: soup });
        const { user, path } = renderApp("/recipes/add");

        await user.type(screen.getByLabelText("Recipe Name"), "Soup");
        await user.type(screen.getByLabelText("Recipe URL"), "https://soup.test");
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Recipe Added")).toBeInTheDocument();
        await waitFor(() => expect(path()).toBe("/recipes/edit/r1"));
        expect(requestsTo("POST /recipes")[0].body).toMatchObject({ name: "Soup", url: "https://soup.test", ingredients: [], image: "" });
    });

    it("shows the API's message when it fails", async () => {
        mockApi("POST /recipes", { status: 400, data: { detail: "Recipe already exists" } });
        const { user } = renderApp("/recipes/add");

        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Recipe already exists")).toBeInTheDocument();
    });

    it("can't import ingredients before it's saved", () => {
        renderApp("/recipes/add");
        expect(screen.getByRole("button", { name: "Import" })).toBeDisabled();
    });
});

describe("editing a recipe", () => {
    it("saves the changes", async () => {
        mockApi("GET /recipes/r1", { data: soup });
        mockApi("PUT /recipes/r1");
        const { user } = renderApp("/recipes/edit/r1");
        await waitFor(() => expect(screen.getByLabelText("Recipe Name")).toHaveValue("Soup"));

        await user.click(screen.getByRole("checkbox"));
        // The recipe's own category isn't offered again
        await user.click(screen.getByLabelText("Categories"));
        expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Lunch"]);
        await user.click(screen.getByRole("option", { name: "Lunch" }));
        await user.type(search(), "sea{Enter}");
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Recipe Updated")).toBeInTheDocument();
        expect(requestsTo("PUT /recipes/r1")[0].body).toMatchObject({
            recipe_id: "r1", visible: true, image: "", categories: [dinner, lunch], ingredients: ["i1", "i2"]
        });
    });

    it("can't be saved when the recipe didn't load", async () => {
        mockApi("GET /recipes/r1", { status: 500 });
        renderApp("/recipes/edit/r1");

        await waitFor(() => expect(requestsTo("GET /recipes/r1")).toHaveLength(1));
        expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
    });

    it("imports ingredients, lists the unknown ones, and reloads the recipe", async () => {
        mockApi("GET /recipes/r1", { data: soup });
        mockApi("POST /recipes/r1/import-ingredients", { data: { unmatched_items: ["Zest", "Thyme"] } });
        const { user } = renderApp("/recipes/edit/r1");
        await screen.findByText("Salt");

        await user.type(screen.getByLabelText("Ingredients to import"), "Salt,Zest,Thyme");
        await user.click(screen.getByRole("button", { name: "Import" }));

        expect(await screen.findByText("Zest,Thyme")).toBeInTheDocument();
        expect(requestsTo("POST /recipes/r1/import-ingredients")[0].body).toEqual({ ingredients: "Salt,Zest,Thyme" });
        await waitFor(() => expect(requestsTo("GET /recipes/r1")).toHaveLength(2));
    });

    it("says when importing fails", async () => {
        mockApi("GET /recipes/r1", { data: soup });
        const { user } = renderApp("/recipes/edit/r1");

        await user.click(screen.getByRole("button", { name: "Import" }));

        expect(await screen.findByText("Unable to import ingredients")).toBeInTheDocument();
        expect(requestsTo("GET /recipes/r1")).toHaveLength(1);
    });
});

it("removes ingredients and categories with their chips, even unnamed ones", async () => {
    // The API returns a null name for a category that no longer exists
    mockApi("GET /recipes/r1", { data: { ...soup, categories: [{ category_id: "gone", name: null }] } });
    mockApi("PUT /recipes/r1");
    const { user } = renderApp("/recipes/edit/r1");
    await screen.findByText("Salt");

    await user.click(screen.getAllByTestId("CancelIcon")[1]);
    await user.click(screen.getAllByTestId("CancelIcon")[0]);
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(await screen.findByText("Recipe Updated")).toBeInTheDocument();
    expect(requestsTo("PUT /recipes/r1")[0].body).toMatchObject({ categories: [], ingredients: [] });
});

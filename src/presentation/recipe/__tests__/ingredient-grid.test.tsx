import { screen } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

const ingredient = (ingredient_id: string, name: string) => ({ ingredient_id, name, affiliate_link: "" });
const soup = {
    recipe_id: "r1", name: "Soup", url: "", visible: false, image: null, attribution: "",
    categories: [], ingredients: [{ ingredient_id: "i1", name: "Salt" }]
};

beforeEach(() => {
    mockApi("GET /ingredient", { data: [ingredient("i2", "Sea Salt"), ingredient("i3", "Salted Nuts"), ingredient("i1", "Salt")] });
    mockApi("GET /categories", { data: [] });
});

const search = () => screen.getByLabelText("Find an ingredient");

describe("ingredient search", () => {
    const openSoup = async () => {
        mockApi("GET /recipes/r1", { data: soup });
        const { user } = renderApp("/recipes/edit/r1");
        await screen.findByText("Salt");
        return user;
    };

    it("puts the closest matches first", async () => {
        const user = await openSoup();

        await user.type(search(), "salt");

        const results = screen.getAllByRole("checkbox", { name: /salt/i });
        expect(results.map((result) => result.textContent)).toEqual(["Salt", "Salted Nuts", "Sea Salt"]);
        expect(results[0]).toBeChecked();
    });

    it("adds and removes by clicking, and Enter never removes", async () => {
        const user = await openSoup();
        const chip = (name: string) => screen.queryByRole("button", { name });
        await user.type(search(), "sea");

        await user.click(screen.getByRole("checkbox", { name: "Sea Salt" }));
        expect(chip("Sea Salt")).toBeInTheDocument();
        await user.click(screen.getByRole("checkbox", { name: "Sea Salt" }));
        expect(chip("Sea Salt")).not.toBeInTheDocument();

        await user.clear(search());
        await user.type(search(), "salt{Enter}");
        expect(chip("Salt")).toBeInTheDocument();
        expect(search()).toHaveValue("");
    });

    it("creates an ingredient that doesn't exist yet", async () => {
        mockApi("POST /ingredient", { status: 201, data: { ingredient_id: "i9", name: "Basil", affiliate_link: "" } });
        const user = await openSoup();

        await user.type(search(), "Basil");
        expect(screen.getByText("No matching ingredients")).toBeInTheDocument();
        await user.type(search(), "{Enter}");

        expect(await screen.findByText("Basil")).toBeInTheDocument();
        expect(requestsTo("POST /ingredient")[0].body).toEqual({ name: "Basil", affiliate_link: "" });
    });

    it("says so when the API replies with something unexpected", async () => {
        mockApi("POST /ingredient", { status: 201, data: null });
        const user = await openSoup();

        await user.type(search(), "Basil{Enter}");

        expect(await screen.findByText("Unable to add ingredient")).toBeInTheDocument();
    });

    it("doesn't create anything when the ingredients haven't loaded", async () => {
        mockApi("GET /ingredient", { status: 500 });
        const user = await openSoup();

        await user.type(search(), "Salt{Enter}");

        expect(requestsTo("POST /ingredient")).toHaveLength(0);
    });

    it("keeps the search when creating fails, and can be cleared", async () => {
        const user = await openSoup();

        await user.type(search(), "Basil");
        await user.click(screen.getByRole("button", { name: 'Create "Basil"' }));
        expect(await screen.findByText("Unable to add ingredient")).toBeInTheDocument();
        expect(search()).toHaveValue("Basil");

        await user.click(screen.getByRole("button", { name: "Clear search" }));
        expect(search()).toHaveValue("");
    });
});

import { fireEvent, screen, waitFor } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

const acme = { brand_id: "b1", name: "Acme", url: "https://acme.test", image: "https://img.test/a.png", image_background: "#000000" };
const salt = { ingredient_id: "i1", name: "Salt", affiliate_link: "" };
const sugar = { ingredient_id: "i2", name: "Sugar", affiliate_link: "" };

describe("brand page", () => {
    beforeEach(() => mockApi("GET /ingredient", { data: [salt, sugar] }));

    it("adds a brand and opens it", async () => {
        mockApi("POST /brands", { status: 201, data: { ...acme, selling_ingredients: [] } });
        mockApi("GET /brands/b1", { data: { ...acme, selling_ingredients: [] } });
        const { user, path } = renderApp("/brands/add");
        expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();

        await user.type(screen.getByLabelText("Brand Name"), " Acme ");
        await user.type(screen.getByLabelText("Website URL"), "https://acme.test");
        await user.type(screen.getByLabelText("Find an ingredient"), "sug{Enter}");
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Brand Added")).toBeInTheDocument();
        await waitFor(() => expect(path()).toBe("/brands/b1"));
        expect(requestsTo("POST /brands")[0].body).toEqual({
            name: "Acme", url: "https://acme.test", image: null, image_background: null, selling_ingredients: ["i2"]
        });
    });

    it("updates a brand", async () => {
        mockApi("GET /brands/b1", {
            data: { ...acme, selling_ingredients: [{ ingredient_id: "i1", name: null }, { ingredient_id: "gone", name: null }] }
        });
        mockApi("PUT /brands/b1", { data: { ...acme, selling_ingredients: [] } });
        const { user } = renderApp("/brands/b1");

        // Names missing from the brand come from the ingredient list, or fall back to the id
        await screen.findByText("Salt");
        expect(screen.getByText("gone")).toBeInTheDocument();
        await user.click(screen.getAllByTestId("CancelIcon")[1]);
        fireEvent.change(screen.getByLabelText("Logo background"), { target: { value: "#ff0000" } });
        await user.click(screen.getByRole("button", { name: "Clear" }));
        await user.clear(screen.getByLabelText("Image URL"));
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Brand Updated")).toBeInTheDocument();
        expect(requestsTo("PUT /brands/b1")[0].body).toEqual({
            name: "Acme", url: "https://acme.test", image: null, image_background: null, selling_ingredients: ["i1"]
        });
    });

    it("shows a readable message for validation errors", async () => {
        mockApi("POST /brands", { status: 422, data: { detail: [{ msg: "Field required" }] } });
        const { user } = renderApp("/brands/add");

        await user.type(screen.getByLabelText("Brand Name"), "Acme");
        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Unable to save brand")).toBeInTheDocument();
    });

    it("says when the brand can't be loaded", async () => {
        mockApi("GET /brands/b1", { status: 404 });
        renderApp("/brands/b1");

        expect(await screen.findByText("Failed to load brand.")).toBeInTheDocument();
        expect(screen.queryByLabelText("Brand Name")).not.toBeInTheDocument();
    });
});

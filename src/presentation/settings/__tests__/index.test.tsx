import { fireEvent, screen, waitFor } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

describe("removal requests", () => {
    beforeEach(() => mockApi("GET /requests", { data: [{ recipe_id: "r1", name: "Soup", attribution: "Jo" }] }));

    it.each([
        ["Accept Removal", "POST /requests/r1", "Request Accepted"],
        ["Remove", "DELETE /requests/r1", "Request Removed"]
    ])("%s takes the request off the list", async (button, route, message) => {
        mockApi(route, { status: 204 });
        const { user } = renderApp("/settings");

        await user.click(await screen.findByRole("button", { name: button }));

        expect(await screen.findByText(message)).toBeInTheDocument();
        await waitFor(() => expect(screen.queryByText("Soup")).not.toBeInTheDocument());
    });
});

describe("algolia", () => {
    it.each([
        ["IMPORT INGREDIENTS", "GET /algolia/ingredients", { success: true, message: "Pushed 3" }, "Pushed 3"],
        ["IMPORT RECIPES", "GET /algolia/recipes", { success: true, message: "Pushed 4" }, "Pushed 4"],
        ["IMPORT CATEGORIES", "GET /algolia/categories", { success: true, message: "Pushed 5" }, "Pushed 5"],
        ["IMPORT Search Results", "GET /algolia/logs", [{}, {}], "Imported 2 search results"]
    ])("%s", async (button, route, data, message) => {
        mockApi("GET /requests", { data: [] });
        mockApi(route, { data });
        const { user } = renderApp("/settings");

        await user.click(screen.getByRole("tab", { name: "Algolia" }));
        await user.click(screen.getByRole("button", { name: button }));

        expect(await screen.findByText(message)).toBeInTheDocument();
    });
});

it("imports a recipe file", async () => {
    mockApi("GET /requests", { data: [] });
    mockApi("POST /import", { status: 201, data: { filename: "recipes.json", total_items: 2, processed: ["a", "b"] } });
    const { user } = renderApp("/settings");
    const file = new File(["[]"], "recipes.json", { type: "application/json" });

    await user.click(screen.getByRole("tab", { name: "Import" }));
    await user.upload(screen.getByLabelText("Select File"), file);

    expect(await screen.findByText("Imported 2 recipes")).toBeInTheDocument();
    expect(screen.getByText(/Selected: recipes.json/)).toBeInTheDocument();
    expect((requestsTo("POST /import")[0].body as FormData).get("file")).toEqual(file);
});

it("does nothing when no file is picked", async () => {
    mockApi("GET /requests", { data: [] });
    const { user } = renderApp("/settings");

    await user.click(screen.getByRole("tab", { name: "Import" }));
    fireEvent.change(screen.getByLabelText("Select File"), { target: { files: [] } });

    expect(requestsTo("POST /import")).toHaveLength(0);
});

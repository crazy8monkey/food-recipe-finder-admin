import { screen, waitFor } from "@testing-library/react";
import { mockApi } from "../../../../test/fake-api";
import { renderApp } from "../../../../test/render-app";

describe("header", () => {
    it("opens pages from the drawer and then closes it", async () => {
        mockApi("GET /recipes", { data: [] });
        mockApi("GET /brands", { data: [] });
        const { user, path } = renderApp("/recipes");

        await user.click(screen.getByRole("button", { name: "open drawer" }));
        await user.click(await screen.findByRole("link", { name: "Brands" }));

        await waitFor(() => expect(path()).toBe("/brands"));
        await waitFor(() => expect(screen.queryByRole("link", { name: "Ingredients" })).not.toBeInTheDocument());
    });

    it("opens the settings from any page", async () => {
        mockApi("GET /requests", { data: [] });
        const { user, path } = renderApp("/recipes/add");

        await user.click(screen.getByRole("link", { name: "settings" }));

        await waitFor(() => expect(path()).toBe("/settings"));
    });

    it("logs out", async () => {
        mockApi("GET /recipes", { data: [] });
        const { user, path } = renderApp("/recipes");
        localStorage.setItem("admin_refresh_token", "refresh");

        await user.click(screen.getByText("LOGOUT"));

        await waitFor(() => expect(path()).toBe("/"));
        expect(screen.queryByText("LOGOUT")).not.toBeInTheDocument();
        expect(localStorage).toHaveLength(0);
    });
});

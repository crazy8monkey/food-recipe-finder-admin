import { screen, waitFor } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

describe("ingredient", () => {
    it("saves the changes", async () => {
        mockApi("GET /ingredient/i1", { data: { ingredient_id: "i1", name: "Salt" } });
        mockApi("PUT /ingredient/i1");
        const { user } = renderApp("/ingredients/i1");
        await waitFor(() => expect(screen.getByLabelText("Ingredient")).toHaveValue("Salt"));

        await user.type(screen.getByLabelText("Ingredient"), "y");
        await user.type(screen.getByLabelText("Affiliate Link"), "https://salt.test");
        await user.click(screen.getByRole("button", { name: "SAVE INFO" }));

        expect(await screen.findByText("Ingredient Info Updated")).toBeInTheDocument();
        expect(requestsTo("PUT /ingredient/i1")[0].body).toEqual({
            ingredient_id: "i1", name: "Salty", affiliate_link: "https://salt.test"
        });
    });
});

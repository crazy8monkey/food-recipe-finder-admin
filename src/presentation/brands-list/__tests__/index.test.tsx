import { screen } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

const acme = { brand_id: "b1", name: "Acme", url: "https://acme.test", image: "https://img.test/a.png", image_background: "#000000" };

describe("brand list", () => {
    beforeEach(() => {
        mockApi("GET /brands", {
            data: [{ ...acme, selling_ingredients: ["i1"] }, { brand_id: "b2", name: "Zed", url: null, image: null, selling_ingredients: [] }]
        });
    });

    it("removes a brand after confirming", async () => {
        jest.spyOn(window, "confirm").mockReturnValue(true);
        mockApi("DELETE /brands/b1", { status: 204 });
        const { user } = renderApp("/brands");

        await user.click(await screen.findByRole("button", { name: "Delete Acme" }));

        expect(await screen.findByText("Brand Removed")).toBeInTheDocument();
        expect(requestsTo("GET /brands")).toHaveLength(2);
    });

    it("does nothing when not confirmed", async () => {
        jest.spyOn(window, "confirm").mockReturnValue(false);
        const { user } = renderApp("/brands");

        await user.click(await screen.findByRole("button", { name: "Delete Acme" }));

        expect(requestsTo("DELETE /brands/b1")).toHaveLength(0);
    });
});

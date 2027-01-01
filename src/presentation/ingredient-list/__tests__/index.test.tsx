import { screen } from "@testing-library/react";
import { mockApi } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";
import { testRemovingRows } from "../../../test/test-removing-rows";

testRemovingRows({
    page: "/ingredients",
    list: "GET /ingredient",
    row: { ingredient_id: "i1", name: "Salt", affiliate_link: "https://salt.test" },
    name: "Salt",
    button: "Delete Salt",
    remove: "DELETE /ingredient/i1",
    success: "Ingredient Removed",
    failure: "Unable to remove ingredient"
});

it("adds an ingredient", async () => {
    mockApi("GET /ingredient", { data: [] });
    mockApi("POST /ingredient", { status: 201, data: { ingredient_id: "i9", name: "Pepper", affiliate_link: "" } });
    const { user } = renderApp("/ingredients");
    await screen.findByText("No data available.");

    await user.type(screen.getByLabelText("Add Nutrition"), "Pepper");
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(await screen.findByRole("link", { name: "Pepper" })).toHaveAttribute("href", "/ingredients/i9");
    expect(screen.queryByText("View Product")).not.toBeInTheDocument();
});

it("says why an ingredient couldn't be added", async () => {
    mockApi("GET /ingredient", { data: [] });
    mockApi("POST /ingredient", { status: 409, data: { detail: "Name already exists" } });
    const { user } = renderApp("/ingredients");

    await user.type(screen.getByLabelText("Add Nutrition"), "Salt");
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(await screen.findByText("Name already exists")).toBeInTheDocument();
    expect(screen.getByLabelText("Add Nutrition")).toHaveValue("Salt");
});

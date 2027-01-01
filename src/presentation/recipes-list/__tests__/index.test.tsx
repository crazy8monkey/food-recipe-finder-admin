import { screen } from "@testing-library/react";
import { mockApi } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";
import { testRemovingRows } from "../../../test/test-removing-rows";

const recipe = {
    recipe_id: "r1", name: "Soup", attribution: "Jo", url: "https://soup.test", visible: true, image: "https://img.test/a.png",
    categories: [{ category_id: "c1", name: "Dinner" }], ingredients: []
};

testRemovingRows({
    page: "/recipes",
    list: "GET /recipes",
    row: recipe,
    name: "Soup",
    button: "delete",
    remove: "DELETE /recipes/r1",
    success: "Recipe Removed",
    failure: "Unable to remove recipe"
});

it("links to the edit page for recipes and handles a missing image", async () => {
    mockApi("GET /recipes", { data: [recipe, { ...recipe, recipe_id: "r2", name: "Stew", image: null, visible: false }] });
    renderApp("/recipes");

    expect(await screen.findByRole("link", { name: "Soup" })).toHaveAttribute("href", "/recipes/edit/r1");
    // Only Soup has an image and is visible
    expect(screen.getByTestId("ImageIcon")).toBeInTheDocument();
    expect(screen.getByTestId("VisibilityIcon")).toBeInTheDocument();
});

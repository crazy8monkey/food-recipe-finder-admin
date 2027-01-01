import { screen, waitFor } from "@testing-library/react";
import { mockApi } from "../test/fake-api";
import { renderApp } from "../test/render-app";

it.each([
    ["/recipes", "ADD RECIPE"],
    ["/recipes/add", "Add Recipe"],
    ["/recipes/edit/1", "Edit Recipe"],
    ["/categories", "New Category"],
    ["/categories/1", "Category"],
    ["/ingredients", "Add Nutrition"],
    ["/ingredients/1", "SAVE INFO"],
    ["/brands", "Add Brand"],
    ["/brands/add", "Ingredients Sold"],
    ["/blog", "ADD BLOG POST"],
    ["/settings", "Removal Requests"]
])("%s opens its page", async (path, text) => {
    renderApp(path);
    expect((await screen.findAllByText(text))[0]).toBeInTheDocument();
});

it("sends logged out users to the login page", () => {
    const { path } = renderApp("/recipes", { loggedIn: false });

    expect(path()).toBe("/");
    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
});

it("hides a message when clicking elsewhere", async () => {
    mockApi("POST /login", { status: 500 });
    const { user } = renderApp("/", { loggedIn: false });
    await user.click(screen.getByRole("button", { name: "LOGIN" }));
    await screen.findByText("Unable to log in");

    await user.click(document.body);

    await waitFor(() => expect(screen.queryByText("Unable to log in")).not.toBeInTheDocument());
});

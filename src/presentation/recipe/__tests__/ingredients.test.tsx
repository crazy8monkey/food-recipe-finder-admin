import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RecipeIngredients from "../ingredients";

const salt = { ingredient_id: "i1", name: "Salt" };
const sugar = { ingredient_id: "i2", name: "Sugar", affiliate_link: "" };

it("toggles ingredients from their chips and from the search", async () => {
    const onToggle = jest.fn();
    render(
        <QueryClientProvider client={new QueryClient()}>
            <RecipeIngredients
                recipeId="r1"
                ingredients={[salt]}
                selectableIngredients={[sugar]}
                onToggle={onToggle}
                onImported={jest.fn()}
            />
        </QueryClientProvider>
    );

    await userEvent.click(screen.getByTestId("CancelIcon"));
    expect(onToggle).toHaveBeenLastCalledWith(salt);

    await userEvent.type(screen.getByLabelText("Find an ingredient"), "sug");
    await userEvent.click(screen.getByRole("checkbox", { name: "Sugar" }));
    expect(onToggle).toHaveBeenLastCalledWith(sugar);
});

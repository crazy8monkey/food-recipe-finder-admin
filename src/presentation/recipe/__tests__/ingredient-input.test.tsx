import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { IngredientInput } from "../ingredient-input";

const renderInput = (recipeId?: string) => {
    const onImported = jest.fn();
    render(
        <QueryClientProvider client={new QueryClient()}>
            <IngredientInput recipeId={recipeId} onImported={onImported} />
        </QueryClientProvider>
    );
    return { onImported };
};

const importText = async (text: string) => {
    await userEvent.type(screen.getByLabelText("Ingredients to import"), text);
    await userEvent.click(screen.getByRole("button", { name: "Import" }));
};

it("imports the text and lists what wasn't matched", async () => {
    mockApi("POST /recipes/r1/import-ingredients", { data: { unmatched_items: ["Zest"] } });
    const { onImported } = renderInput("r1");

    await importText("Salt,Zest");

    expect(await screen.findByText("Zest")).toBeInTheDocument();
    expect(onImported).toHaveBeenCalledTimes(1);
    expect(requestsTo("POST /recipes/r1/import-ingredients")[0].body).toEqual({ ingredients: "Salt,Zest" });
});

it("doesn't report an import that failed", async () => {
    mockApi("POST /recipes/r1/import-ingredients", { status: 500 });
    const { onImported } = renderInput("r1");

    await importText("Salt");

    await waitFor(() => expect(requestsTo("POST /recipes/r1/import-ingredients")).toHaveLength(1));
    expect(onImported).not.toHaveBeenCalled();
});

it("is disabled until the recipe is saved", () => {
    renderInput();
    expect(screen.getByRole("button", { name: "Import" })).toBeDisabled();
});

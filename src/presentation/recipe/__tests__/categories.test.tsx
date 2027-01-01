import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockApi } from "../../../test/fake-api";
import Categories from "../categories";

const dinner = { category_id: "c1", name: "Dinner" };
const lunch = { category_id: "c2", name: "Lunch" };

it("loads the categories and adds the picked one", async () => {
    mockApi("GET /categories", { data: [dinner, lunch] });
    const setCategories = jest.fn();
    render(
        <QueryClientProvider client={new QueryClient()}>
            <Categories categories={[dinner]} setCategories={setCategories} />
        </QueryClientProvider>
    );
    expect(screen.getByText("Loading...")).toBeInTheDocument();

    await userEvent.click(await screen.findByLabelText("Categories"));
    await userEvent.click(screen.getByRole("option", { name: "Lunch" }));

    expect(setCategories).toHaveBeenCalledWith([dinner, lunch]);
});

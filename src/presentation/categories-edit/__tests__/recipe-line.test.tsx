import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Recipe } from "../../../domain/model/recipe";
import RecipeLine from "../recipe-line";

it("switches the recipe to the picked category", async () => {
    const onSwitch = jest.fn();
    const recipe = { recipe_id: "r1", name: "Soup", url: "https://soup.test" } as Recipe;
    render(
        <MemoryRouter>
            <RecipeLine recipe={recipe} categories={[{ category_id: "c2", name: "Lunch" }]} onSwitch={onSwitch} />
        </MemoryRouter>
    );
    expect(screen.getByRole("link")).toHaveAttribute("href", "https://soup.test");
    expect(screen.getByRole("button", { name: "Switch" })).toBeDisabled();

    await userEvent.click(screen.getByLabelText("Change Category"));
    await userEvent.click(screen.getByRole("option", { name: "Lunch" }));
    await userEvent.click(screen.getByRole("button", { name: "Switch" }));

    expect(onSwitch).toHaveBeenCalledWith("r1", "c2");
});

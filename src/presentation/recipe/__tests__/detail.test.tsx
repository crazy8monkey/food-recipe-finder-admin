import { fireEvent, render, screen } from "@testing-library/react";
import RecipeDetail from "../detail";

const recipe = { name: "Soup", image: null, url: "https://soup.test", attribution: "Jo", visible: false };

it("shows the recipe, with a blank field for a missing image", () => {
    render(<RecipeDetail recipe={recipe} updateRecipe={jest.fn()} />);

    expect(screen.getByLabelText("Recipe Name")).toHaveValue("Soup");
    expect(screen.getByLabelText("Recipe Image URL")).toHaveValue("");
    expect(screen.getByRole("checkbox")).not.toBeChecked();
});

it.each([
    ["Recipe Name", "name"],
    ["Recipe Image URL", "image"],
    ["Recipe URL", "url"],
    ["Attribution", "attribution"]
])("%s changes only the %s", (label, key) => {
    const updateRecipe = jest.fn();
    render(<RecipeDetail recipe={recipe} updateRecipe={updateRecipe} />);

    fireEvent.change(screen.getByLabelText(label), { target: { value: "New" } });

    expect(updateRecipe).toHaveBeenCalledWith({ [key]: "New" });
});

it("changes the visibility", () => {
    const updateRecipe = jest.fn();
    render(<RecipeDetail recipe={recipe} updateRecipe={updateRecipe} />);

    fireEvent.click(screen.getByRole("checkbox"));

    expect(updateRecipe).toHaveBeenCalledWith({ visible: true });
});

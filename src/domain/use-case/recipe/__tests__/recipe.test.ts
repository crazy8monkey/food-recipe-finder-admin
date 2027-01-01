import { act, waitFor } from "@testing-library/react";
import { renderUseCase } from "../../../../test/render-hook";
import { IRecipeRepository } from "../../../repository/recipe-repository";
import { useGetRecipe } from "../use-get-recipe";
import { useGetRecipeList } from "../use-get-recipe-list";
import { useImportIngredients } from "../use-import-ingredients";
import { useRemoveRecipe } from "../use-remove-recipe";
import { useSaveRecipe } from "../use-save-recipe";

const fakeRepository = (methods: Partial<IRecipeRepository>) => methods as IRecipeRepository;

it("useGetRecipeList loads the list", async () => {
    const getRecipes = jest.fn().mockResolvedValue([]);
    const { result } = renderUseCase(() => useGetRecipeList(fakeRepository({ getRecipes })));

    await waitFor(() => expect(result.current.data).toEqual([]));
});

it("useGetRecipe loads by id, and waits until there is one", async () => {
    const getRecipe = jest.fn().mockResolvedValue({ name: "Loaded" });
    const { result } = renderUseCase(() => useGetRecipe(fakeRepository({ getRecipe }), "1"));
    await waitFor(() => expect(result.current.data).toEqual({ name: "Loaded" }));
    expect(getRecipe).toHaveBeenCalledWith("1");

    getRecipe.mockClear();
    const { result: withoutId } = renderUseCase(() => useGetRecipe(fakeRepository({ getRecipe }), undefined));
    expect(withoutId.current.fetchStatus).toBe("idle");
    expect(getRecipe).not.toHaveBeenCalled();
});

it("useRemoveRecipe takes the removed item off the cached list", async () => {
    const remove = jest.fn().mockResolvedValue(undefined);
    const { result, cache } = renderUseCase(
        () => useRemoveRecipe(fakeRepository({ remove })),
        { "recipe-list": [{ recipe_id: "1" }, { recipe_id: "2" }] }
    );

    await act(() => result.current.mutateAsync("1"));

    expect(remove).toHaveBeenCalledWith("1");
    expect(cache("recipe-list")).toEqual([{ recipe_id: "2" }]);
});

it("useImportIngredients returns what couldn't be matched", async () => {
    const importIngredients = jest.fn().mockResolvedValue({ unmatched_items: ["Zest"] });
    const { result } = renderUseCase(() => useImportIngredients(fakeRepository({ importIngredients })));

    const response = await act(() => result.current.mutateAsync({ id: "r1", ingredients: "Salt,Zest" }));

    expect(importIngredients).toHaveBeenCalledWith("r1", "Salt,Zest");
    expect(response).toEqual({ unmatched_items: ["Zest"] });
});

describe("useSaveRecipe", () => {
    const soup = { name: "Soup", url: "", visible: true, image: "", attribution: "", categories: [], ingredients: [] };

    it("creates a new recipe and opens it", async () => {
        const newRecipe = jest.fn().mockResolvedValue({ id: "r1" });
        const { result, path } = renderUseCase(() => useSaveRecipe(fakeRepository({ newRecipe })));

        await act(() => result.current.mutateAsync(soup));

        expect(newRecipe).toHaveBeenCalledWith(soup);
        expect(path()).toBe("/recipes/edit/r1");
    });

    it("updates an existing recipe and stays on the page", async () => {
        const updateRecipe = jest.fn().mockResolvedValue({});
        const { result, path } = renderUseCase(() => useSaveRecipe(fakeRepository({ updateRecipe })));

        await act(() => result.current.mutateAsync({ ...soup, recipe_id: "r1" }));

        expect(updateRecipe).toHaveBeenCalledWith("r1", { ...soup, recipe_id: "r1" });
        expect(path()).toBe("/");
    });
});

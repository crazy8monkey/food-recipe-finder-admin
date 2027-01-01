import { act, waitFor } from "@testing-library/react";
import { renderUseCase } from "../../../../test/render-hook";
import { ICategoryRepository } from "../../../repository/category-repository";
import { useGetCategories } from "../use-get-categories";
import { useGetCategory } from "../use-get-category";
import { useGetCategoryRecipes } from "../use-get-category-recipes";
import { useRemoveCategory } from "../use-remove-category";
import { useSaveCategory } from "../use-save-category";
import { useSwitchRecipeCategory } from "../use-switch-recipe-category";

const fakeRepository = (methods: Partial<ICategoryRepository>) => methods as ICategoryRepository;

it("useGetCategories loads the list", async () => {
    const getCategories = jest.fn().mockResolvedValue([]);
    const { result } = renderUseCase(() => useGetCategories(fakeRepository({ getCategories })));

    await waitFor(() => expect(result.current.data).toEqual([]));
});

it("useGetCategory loads by id, and waits until there is one", async () => {
    const getCategory = jest.fn().mockResolvedValue({ name: "Loaded" });
    const { result } = renderUseCase(() => useGetCategory(fakeRepository({ getCategory }), "1"));
    await waitFor(() => expect(result.current.data).toEqual({ name: "Loaded" }));
    expect(getCategory).toHaveBeenCalledWith("1");

    getCategory.mockClear();
    const { result: withoutId } = renderUseCase(() => useGetCategory(fakeRepository({ getCategory }), undefined));
    expect(withoutId.current.fetchStatus).toBe("idle");
    expect(getCategory).not.toHaveBeenCalled();
});

it("useGetCategoryRecipes loads by id, and waits until there is one", async () => {
    const getRecipes = jest.fn().mockResolvedValue([{ name: "Soup" }]);
    const { result } = renderUseCase(() => useGetCategoryRecipes(fakeRepository({ getRecipes }), "1"));
    await waitFor(() => expect(result.current.data).toEqual([{ name: "Soup" }]));
    expect(getRecipes).toHaveBeenCalledWith("1");

    getRecipes.mockClear();
    const { result: withoutId } = renderUseCase(() => useGetCategoryRecipes(fakeRepository({ getRecipes }), undefined));
    expect(withoutId.current.fetchStatus).toBe("idle");
    expect(getRecipes).not.toHaveBeenCalled();
});

it("useRemoveCategory takes the removed item off the cached list", async () => {
    const removeCategory = jest.fn().mockResolvedValue(undefined);
    const { result, cache } = renderUseCase(
        () => useRemoveCategory(fakeRepository({ removeCategory })),
        { "category-list": [{ category_id: "1" }, { category_id: "2" }] }
    );

    await act(() => result.current.mutateAsync("1"));

    expect(removeCategory).toHaveBeenCalledWith("1");
    expect(cache("category-list")).toEqual([{ category_id: "2" }]);
});

describe("useSaveCategory", () => {
    const category = { name: "Lunch" };

    it("adds a new category to the cached list", async () => {
        const createCategory = jest.fn().mockResolvedValue({ category_id: "c1", name: "Lunch" });
        const { result, cache } = renderUseCase(
            () => useSaveCategory(fakeRepository({ createCategory })), { "category-list": [] }
        );

        await act(() => result.current.mutateAsync({ category }));

        expect(createCategory).toHaveBeenCalledWith(category);
        expect(cache("category-list")).toEqual([{ category_id: "c1", name: "Lunch", recipe_count: 0 }]);
    });

    it("updates the cached category", async () => {
        const updateCategory = jest.fn().mockResolvedValue(null);
        const { result, cache } = renderUseCase(() => useSaveCategory(fakeRepository({ updateCategory })));

        await act(() => result.current.mutateAsync({ id: "c1", category }));

        expect(updateCategory).toHaveBeenCalledWith("c1", category);
        expect(cache("category/c1")).toEqual({ category_id: "c1", name: "Lunch" });
    });
});

describe("useSwitchRecipeCategory", () => {
    const move = { recipe_id: "r1", category_id: "c2" };

    it("takes the recipe off the old category's list", async () => {
        const switchRecipe = jest.fn().mockResolvedValue({});
        const { result, cache } = renderUseCase(
            () => useSwitchRecipeCategory(fakeRepository({ switchRecipe }), "c1"),
            { "category-recipes/c1": [{ recipe_id: "r1" }, { recipe_id: "r2" }] }
        );

        await act(() => result.current.mutateAsync(move));

        expect(switchRecipe).toHaveBeenCalledWith("c1", move);
        expect(cache("category-recipes/c1")).toEqual([{ recipe_id: "r2" }]);
    });

    it("works when that list hasn't been loaded", async () => {
        const switchRecipe = jest.fn().mockResolvedValue({});
        const { result, cache } = renderUseCase(() => useSwitchRecipeCategory(fakeRepository({ switchRecipe }), "c1"));

        await act(() => result.current.mutateAsync(move));

        expect(cache("category-recipes/c1")).toBeUndefined();
    });
});

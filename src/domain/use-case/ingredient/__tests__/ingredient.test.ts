import { act, waitFor } from "@testing-library/react";
import { renderUseCase } from "../../../../test/render-hook";
import { IIngredientRepository } from "../../../repository/ingredient-repository";
import { useGetIngredient } from "../use-get-ingredient";
import { useGetIngredients } from "../use-get-ingredients";
import { useRemoveIngredient } from "../use-remove-ingredient";
import { useSaveIngredient } from "../use-save-ingredient";

const fakeRepository = (methods: Partial<IIngredientRepository>) => methods as IIngredientRepository;

it("useGetIngredients loads the list", async () => {
    const getList = jest.fn().mockResolvedValue([]);
    const { result } = renderUseCase(() => useGetIngredients(fakeRepository({ getList })));

    await waitFor(() => expect(result.current.data).toEqual([]));
});

it("useGetIngredient loads by id, and waits until there is one", async () => {
    const getItem = jest.fn().mockResolvedValue({ name: "Loaded" });
    const { result } = renderUseCase(() => useGetIngredient(fakeRepository({ getItem }), "1"));
    await waitFor(() => expect(result.current.data).toEqual({ name: "Loaded" }));
    expect(getItem).toHaveBeenCalledWith("1");

    getItem.mockClear();
    const { result: withoutId } = renderUseCase(() => useGetIngredient(fakeRepository({ getItem }), undefined));
    expect(withoutId.current.fetchStatus).toBe("idle");
    expect(getItem).not.toHaveBeenCalled();
});

it("useRemoveIngredient takes the removed item off the cached list", async () => {
    const remove = jest.fn().mockResolvedValue(undefined);
    const { result, cache } = renderUseCase(
        () => useRemoveIngredient(fakeRepository({ remove })),
        { "ingredient-list": [{ ingredient_id: "1" }, { ingredient_id: "2" }] }
    );

    await act(() => result.current.mutateAsync("1"));

    expect(remove).toHaveBeenCalledWith("1");
    expect(cache("ingredient-list")).toEqual([{ ingredient_id: "2" }]);
});

describe("useSaveIngredient", () => {
    const salt = { name: "Salt", affiliate_link: "" };

    it.each([
        ["adds the new ingredient to the cached list", { ...salt, ingredient_id: "i1" }, [{ ...salt, ingredient_id: "i1" }]],
        ["leaves the cached list alone when the API returns nothing", null, []]
    ])("%s", async (_name, saved, list) => {
        const createItem = jest.fn().mockResolvedValue(saved);
        const { result, cache } = renderUseCase(
            () => useSaveIngredient(fakeRepository({ createItem })), { "ingredient-list": [] }
        );

        await act(() => result.current.mutateAsync(salt));

        expect(createItem).toHaveBeenCalledWith(salt);
        expect(cache("ingredient-list")).toEqual(list);
    });

    it("updates the cached ingredient", async () => {
        const updateItem = jest.fn().mockResolvedValue(null);
        const { result, cache } = renderUseCase(() => useSaveIngredient(fakeRepository({ updateItem })));
        const changed = { ...salt, ingredient_id: "i1" };

        await act(() => result.current.mutateAsync(changed));

        expect(updateItem).toHaveBeenCalledWith("i1", changed);
        expect(cache("ingredient/i1")).toEqual(changed);
    });
});

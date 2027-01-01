import { act, waitFor } from "@testing-library/react";
import { renderUseCase } from "../../../../test/render-hook";
import { IBrandRepository } from "../../../repository/brand-repository";
import { useGetBrand } from "../use-get-brand";
import { useGetBrands } from "../use-get-brands";
import { useRemoveBrand } from "../use-remove-brand";
import { useSaveBrand } from "../use-save-brand";

const fakeRepository = (methods: Partial<IBrandRepository>) => methods as IBrandRepository;

const brand = { name: "Acme", url: null, image: null, selling_ingredients: [] };

it("useGetBrands loads the list", async () => {
    const getList = jest.fn().mockResolvedValue([]);
    const { result } = renderUseCase(() => useGetBrands(fakeRepository({ getList })));

    await waitFor(() => expect(result.current.data).toEqual([]));
});

it("useGetBrand loads by id, and waits until there is one", async () => {
    const getItem = jest.fn().mockResolvedValue({ name: "Loaded" });
    const { result } = renderUseCase(() => useGetBrand(fakeRepository({ getItem }), "1"));
    await waitFor(() => expect(result.current.data).toEqual({ name: "Loaded" }));
    expect(getItem).toHaveBeenCalledWith("1");

    getItem.mockClear();
    const { result: withoutId } = renderUseCase(() => useGetBrand(fakeRepository({ getItem }), undefined));
    expect(withoutId.current.fetchStatus).toBe("idle");
    expect(getItem).not.toHaveBeenCalled();
});

it("useRemoveBrand forgets the brand and reloads the list", async () => {
    const remove = jest.fn().mockResolvedValue(undefined);
    const { result, cache, isStale } = renderUseCase(
        () => useRemoveBrand(fakeRepository({ remove })),
        { "brand/b1": brand, "brand-list": [brand] }
    );

    await act(() => result.current.mutateAsync("b1"));

    expect(remove).toHaveBeenCalledWith("b1");
    expect(cache("brand/b1")).toBeUndefined();
    expect(isStale("brand-list")).toBe(true);
});

it("useSaveBrand creates or updates, then reloads the brand and the list", async () => {
    const createItem = jest.fn().mockResolvedValue({ ...brand, brand_id: "b1" });
    const updateItem = jest.fn().mockResolvedValue({ ...brand, brand_id: "b1" });
    const { result, isStale } = renderUseCase(
        () => useSaveBrand(fakeRepository({ createItem, updateItem })),
        { "brand/b1": brand, "brand-list": [brand] }
    );

    await act(() => result.current.mutateAsync({ data: brand }));
    expect(createItem).toHaveBeenCalledWith(brand);
    expect(updateItem).not.toHaveBeenCalled();
    expect(isStale("brand/b1")).toBe(true);
    expect(isStale("brand-list")).toBe(true);

    await act(() => result.current.mutateAsync({ id: "b1", data: brand }));
    expect(updateItem).toHaveBeenCalledWith("b1", brand);
});

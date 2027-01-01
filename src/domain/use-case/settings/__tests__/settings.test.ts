import { act } from "@testing-library/react";
import { renderUseCase } from "../../../../test/render-hook";
import { useAlgoliaImport } from "../use-algolia-import";
import { useAlgoliaImportSearchLogs } from "../use-algolia-import-search-logs";
import { useImportRecipes } from "../use-import-recipes";

const fakeAlgolia = () => ({
    importIndex: jest.fn().mockResolvedValue({ success: true, message: "Done" }),
    importSearchLogs: jest.fn().mockResolvedValue([{}])
});

it("useAlgoliaImport imports the given index", async () => {
    const repository = fakeAlgolia();
    const { result } = renderUseCase(() => useAlgoliaImport(repository));

    const response = await act(() => result.current.mutateAsync("categories"));

    expect(repository.importIndex).toHaveBeenCalledWith("categories");
    expect(response.message).toBe("Done");
});

it("useAlgoliaImportSearchLogs returns the imported logs", async () => {
    const repository = fakeAlgolia();
    const { result } = renderUseCase(() => useAlgoliaImportSearchLogs(repository));

    expect(await act(() => result.current.mutateAsync())).toEqual([{}]);
});

it("useImportRecipes sends the file as form data", async () => {
    const saveRecipes = jest.fn().mockResolvedValue({});
    const { result } = renderUseCase(() => useImportRecipes({ saveRecipes }));
    const file = new File(["[]"], "recipes.json");

    await act(() => result.current.mutateAsync(file));

    expect(saveRecipes.mock.calls[0][0].get("file")).toEqual(file);
});

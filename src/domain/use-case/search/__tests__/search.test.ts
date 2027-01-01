import { act, waitFor } from "@testing-library/react";
import { renderUseCase } from "../../../../test/render-hook";
import { ISearchResultRepository } from "../../../repository/search-result-repository";
import { useGetSearchResults } from "../use-get-search-results";
import { useRemoveSearchResult } from "../use-remove-search-result";

const fakeRepository = (methods: Partial<ISearchResultRepository>) => methods as ISearchResultRepository;

it("useGetSearchResults loads the list", async () => {
    const getList = jest.fn().mockResolvedValue([]);
    const { result } = renderUseCase(() => useGetSearchResults(fakeRepository({ getList })));

    await waitFor(() => expect(result.current.data).toEqual([]));
});

it("useRemoveSearchResult takes the removed item off the cached list", async () => {
    const remove = jest.fn().mockResolvedValue(undefined);
    const { result, cache } = renderUseCase(
        () => useRemoveSearchResult(fakeRepository({ remove })),
        { "search-results-list": [{ search_id: "1" }, { search_id: "2" }] }
    );

    await act(() => result.current.mutateAsync("1"));

    expect(remove).toHaveBeenCalledWith("1");
    expect(cache("search-results-list")).toEqual([{ search_id: "2" }]);
});

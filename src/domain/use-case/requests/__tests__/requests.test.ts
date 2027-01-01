import { act, waitFor } from "@testing-library/react";
import { renderUseCase } from "../../../../test/render-hook";
import { IRequestRepository } from "../../../repository/requests-repository";
import { useGetRequests } from "../use-get-requests";
import { useRemoveRecipeRequest } from "../use-remove-request";
import { useSaveRecipeRequest } from "../use-save-recipe-request";

const fakeRepository = (methods: Partial<IRequestRepository>) => methods as IRequestRepository;

it("useGetRequests loads the list", async () => {
    const getRequests = jest.fn().mockResolvedValue([]);
    const { result } = renderUseCase(() => useGetRequests(fakeRepository({ getRequests })));

    await waitFor(() => expect(result.current.data).toEqual([]));
});

it("useSaveRecipeRequest takes the removed item off the cached list", async () => {
    const acceptRequest = jest.fn().mockResolvedValue(undefined);
    const { result, cache } = renderUseCase(
        () => useSaveRecipeRequest(fakeRepository({ acceptRequest })),
        { "recipe-requests": [{ recipe_id: "1" }, { recipe_id: "2" }] }
    );

    await act(() => result.current.mutateAsync("1"));

    expect(acceptRequest).toHaveBeenCalledWith("1");
    expect(cache("recipe-requests")).toEqual([{ recipe_id: "2" }]);
});

it("useRemoveRecipeRequest takes the removed item off the cached list", async () => {
    const removeRequest = jest.fn().mockResolvedValue(undefined);
    const { result, cache } = renderUseCase(
        () => useRemoveRecipeRequest(fakeRepository({ removeRequest })),
        { "recipe-requests": [{ recipe_id: "1" }, { recipe_id: "2" }] }
    );

    await act(() => result.current.mutateAsync("1"));

    expect(removeRequest).toHaveBeenCalledWith("1");
    expect(cache("recipe-requests")).toEqual([{ recipe_id: "2" }]);
});

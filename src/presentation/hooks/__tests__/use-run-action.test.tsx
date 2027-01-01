import { act, renderHook } from "@testing-library/react";
import { AxiosError, AxiosResponse } from "axios";
import { ReactNode } from "react";
import { SnackBarContext } from "../../../context/snackbar";
import { useRunAction } from "../use-run-action";

const setup = () => {
    const setMessage = jest.fn();
    const wrapper = ({ children }: { children: ReactNode }) => (
        <SnackBarContext.Provider value={{ setMessage }}>{children}</SnackBarContext.Provider>
    );
    return { setMessage, runAction: renderHook(() => useRunAction(), { wrapper }).result.current };
};

const apiError = (data: unknown) =>
    new AxiosError("Failed", undefined, undefined, null, { status: 400, data } as AxiosResponse);

describe("when the action works", () => {
    it("returns the result and shows the message", async () => {
        const { runAction, setMessage } = setup();

        const result = await act(() => runAction(async () => 3, { success: "Saved", failure: "Failed" }));

        expect(result).toBe(3);
        expect(setMessage).toHaveBeenCalledWith("Saved");
    });

    it("can build the message from the result", async () => {
        const { runAction, setMessage } = setup();

        await act(() => runAction(async () => 3, { success: (count) => `Saved ${count}`, failure: "Failed" }));

        expect(setMessage).toHaveBeenCalledWith("Saved 3");
    });

    it("stays quiet without a success message", async () => {
        const { runAction, setMessage } = setup();

        await act(() => runAction(async () => 3, { failure: "Failed" }));

        expect(setMessage).not.toHaveBeenCalled();
    });
});

describe("when the action fails", () => {
    it.each([
        ["the API's message", apiError({ detail: "Name already exists" }), "Name already exists"],
        ["the fallback for validation errors", apiError({ detail: [{ msg: "Required" }] }), "Failed"],
        ["the fallback for an empty reply", apiError(undefined), "Failed"],
        ["the fallback when there's no reply", new AxiosError("Network Error"), "Failed"],
        ["the fallback for any other error", new Error("Bug"), "Failed"]
    ])("shows %s", async (_name, error, message) => {
        const { runAction, setMessage } = setup();

        const result = await act(() => runAction(() => Promise.reject(error), { success: "Saved", failure: "Failed" }));

        expect(result).toBeUndefined();
        expect(setMessage.mock.calls).toEqual([[message]]);
    });
});

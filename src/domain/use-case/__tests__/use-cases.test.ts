import { act, waitFor } from "@testing-library/react";
import { renderUseCase } from "../../../test/render-hook";
import { useGetAccountList } from "../use-get-account-list";
import { useGetContactList } from "../use-get-contact-list";
import { useLogin } from "../use-login";

it("useGetAccountList loads the accounts", async () => {
    const getList = jest.fn().mockResolvedValue([{ user_id: "u1" }]);
    const { result } = renderUseCase(() => useGetAccountList({ getList }));

    await waitFor(() => expect(result.current.data).toEqual([{ user_id: "u1" }]));
});

it("useGetContactList loads the contacts", async () => {
    const getSubmissions = jest.fn().mockResolvedValue([{ contact_id: "k1" }]);
    const { result } = renderUseCase(() => useGetContactList({ getSubmissions }));

    await waitFor(() => expect(result.current.data).toEqual([{ contact_id: "k1" }]));
});

it("useLogin logs in as an admin, saves the tokens, and opens the recipes", async () => {
    const login = jest.fn().mockResolvedValue({ token: "access", refresh_token: "refresh" });
    const { result, path } = renderUseCase(() => useLogin({ login }));
    const credentials = { email: "me@example.com", password: "secret" };

    await act(() => result.current.mutateAsync(credentials));

    expect(login).toHaveBeenCalledWith(credentials, "admin");
    expect(localStorage.getItem("admin_token")).toBe("access");
    expect(localStorage.getItem("admin_refresh_token")).toBe("refresh");
    expect(path()).toBe("/recipes");
});

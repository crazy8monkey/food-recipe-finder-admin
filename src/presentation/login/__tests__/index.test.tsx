import { screen, waitFor } from "@testing-library/react";
import { mockApi, requestsTo } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

const fillLogin = async (user: ReturnType<typeof renderApp>["user"]) => {
    await user.type(screen.getByLabelText("Email"), "me@example.com");
    await user.type(screen.getByLabelText("Password"), "secret");
    await user.click(screen.getByRole("button", { name: "LOGIN" }));
};

describe("logging in", () => {
    it("saves the tokens, opens the recipes, and shows the header", async () => {
        mockApi("POST /login", { status: 201, data: { token: "access", refresh_token: "refresh" } });
        mockApi("GET /recipes", { data: [] });
        const { user, path } = renderApp("/", { loggedIn: false });
        expect(screen.queryByText("LOGOUT")).not.toBeInTheDocument();

        await fillLogin(user);

        expect(await screen.findByText("LOGOUT")).toBeInTheDocument();
        await waitFor(() => expect(path()).toBe("/recipes"));
        expect(localStorage.getItem("admin_token")).toBe("access");
        expect(localStorage.getItem("admin_refresh_token")).toBe("refresh");
        expect(requestsTo("POST /login")).toEqual([expect.objectContaining({
            body: { email: "me@example.com", password: "secret" },
            params: { type: "admin" }
        })]);
    });

    it("shows why it failed", async () => {
        mockApi("POST /login", { status: 401, data: { detail: "Wrong password" } });
        const { user, path } = renderApp("/", { loggedIn: false });

        await fillLogin(user);

        expect(await screen.findByText("Wrong password")).toBeInTheDocument();
        expect(path()).toBe("/");
    });
});

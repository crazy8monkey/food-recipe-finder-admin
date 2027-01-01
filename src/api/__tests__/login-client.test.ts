import { mockApi, requestsTo } from "../../test/fake-api";
import LoginClient from "../login-client";

it("sends the credentials and the account type", async () => {
    mockApi("POST /login", { status: 201, data: { token: "access" } });
    const credentials = { email: "me@example.com", password: "secret" };

    expect(await new LoginClient().login(credentials, "admin")).toEqual({ token: "access" });
    expect(requestsTo("POST /login")).toEqual([expect.objectContaining({ body: credentials, params: { type: "admin" } })]);
});

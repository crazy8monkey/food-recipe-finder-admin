import { mockApi, requestsTo } from "../../test/fake-api";
import AccountClient from "../account-client";

const client = new AccountClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["getList", () => client.getList(), "GET /account/list", undefined]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    expect(await call()).toEqual(reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

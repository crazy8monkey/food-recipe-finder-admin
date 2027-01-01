import { mockApi, requestsTo } from "../../test/fake-api";
import SearchResultClient from "../search-result-client";

const client = new SearchResultClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["getList", () => client.getList(), "GET /search", undefined],
    ["remove", () => client.remove("s1"), "DELETE /search/s1", undefined]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    const result = await call();

    // Deleting has nothing to return
    expect(result).toEqual(route.startsWith("DELETE") ? undefined : reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

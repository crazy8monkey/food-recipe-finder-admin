import { mockApi, requestsTo } from "../../test/fake-api";
import RecipeRequestClient from "../requests-client";

const client = new RecipeRequestClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["getRequests", () => client.getRequests(), "GET /requests", undefined],
    ["acceptRequest", () => client.acceptRequest("r1"), "POST /requests/r1", null],
    ["removeRequest", () => client.removeRequest("r1"), "DELETE /requests/r1", undefined]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    const result = await call();

    // Deleting has nothing to return
    expect(result).toEqual(route.startsWith("DELETE") ? undefined : reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

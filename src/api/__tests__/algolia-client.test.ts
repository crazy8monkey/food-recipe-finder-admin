import { mockApi, requestsTo } from "../../test/fake-api";
import AlgoliaClient from "../algolia-client";

const client = new AlgoliaClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["importIndex", () => client.importIndex("recipes"), "GET /algolia/recipes", undefined],
    ["importSearchLogs", () => client.importSearchLogs(), "GET /algolia/logs", undefined]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    expect(await call()).toEqual(reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

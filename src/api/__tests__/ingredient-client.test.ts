import { mockApi, requestsTo } from "../../test/fake-api";
import IngredientClient from "../ingredient-client";

const client = new IngredientClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["getList", () => client.getList(), "GET /ingredient", undefined],
    ["getItem", () => client.getItem("i1"), "GET /ingredient/i1", undefined],
    ["createItem", () => client.createItem({ name: "Salt", affiliate_link: "" }), "POST /ingredient", { name: "Salt", affiliate_link: "" }],
    ["updateItem", () => client.updateItem("i1", { name: "Salt", affiliate_link: "" }), "PUT /ingredient/i1", { name: "Salt", affiliate_link: "" }],
    ["remove", () => client.remove("i1"), "DELETE /ingredient/i1", undefined]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    const result = await call();

    // Deleting has nothing to return
    expect(result).toEqual(route.startsWith("DELETE") ? undefined : reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

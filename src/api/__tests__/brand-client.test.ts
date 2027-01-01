import { mockApi, requestsTo } from "../../test/fake-api";
import BrandClient from "../brand-client";

const client = new BrandClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["getList", () => client.getList(), "GET /brands", undefined],
    ["getItem", () => client.getItem("b1"), "GET /brands/b1", undefined],
    ["createItem", () => client.createItem({ name: "Acme", url: null, image: null, selling_ingredients: [] }), "POST /brands", { name: "Acme", url: null, image: null, selling_ingredients: [] }],
    ["updateItem", () => client.updateItem("b1", { name: "Acme", url: null, image: null, selling_ingredients: [] }), "PUT /brands/b1", { name: "Acme", url: null, image: null, selling_ingredients: [] }],
    ["remove", () => client.remove("b1"), "DELETE /brands/b1", undefined]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    const result = await call();

    // Deleting has nothing to return
    expect(result).toEqual(route.startsWith("DELETE") ? undefined : reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

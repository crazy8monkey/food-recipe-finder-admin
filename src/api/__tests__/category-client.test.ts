import { mockApi, requestsTo } from "../../test/fake-api";
import CategoryClient from "../category-client";

const client = new CategoryClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["getCategories", () => client.getCategories(), "GET /categories", undefined],
    ["getCategory", () => client.getCategory("c1"), "GET /categories/c1", undefined],
    ["createCategory", () => client.createCategory({ name: "Dinner" }), "POST /categories", { name: "Dinner" }],
    ["updateCategory", () => client.updateCategory("c1", { name: "Dinner" }), "PUT /categories/c1", { name: "Dinner" }],
    ["removeCategory", () => client.removeCategory("c1"), "DELETE /categories/c1", undefined],
    ["getRecipes", () => client.getRecipes("c1"), "GET /categories/c1/recipes", undefined],
    ["switchRecipe", () => client.switchRecipe("c1", { recipe_id: "r1", category_id: "c2" }), "PUT /categories/c1/recipes", { recipe_id: "r1", category_id: "c2" }]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    const result = await call();

    // Deleting has nothing to return
    expect(result).toEqual(route.startsWith("DELETE") ? undefined : reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

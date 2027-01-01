import { mockApi, requestsTo } from "../../test/fake-api";
import RecipeClient from "../recipe-client";

const client = new RecipeClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["getRecipes", () => client.getRecipes(), "GET /recipes", undefined],
    ["getRecipe", () => client.getRecipe("r1"), "GET /recipes/r1", undefined],
    ["newRecipe", () => client.newRecipe({ name: "Soup", url: "", visible: true, image: "", attribution: "", categories: [], ingredients: ["i1"] }), "POST /recipes", { name: "Soup", url: "", visible: true, image: "", attribution: "", categories: [], ingredients: ["i1"] }],
    ["updateRecipe", () => client.updateRecipe("r1", { name: "Soup", url: "", visible: true, image: "", attribution: "", categories: [], ingredients: ["i1"] }), "PUT /recipes/r1", { name: "Soup", url: "", visible: true, image: "", attribution: "", categories: [], ingredients: ["i1"] }],
    ["remove", () => client.remove("r1"), "DELETE /recipes/r1", undefined],
    ["importIngredients", () => client.importIngredients("r1", "Salt,Basil"), "POST /recipes/r1/import-ingredients", { ingredients: "Salt,Basil" }]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    const result = await call();

    // Deleting has nothing to return
    expect(result).toEqual(route.startsWith("DELETE") ? undefined : reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

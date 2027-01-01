import { mockApi, requestsTo } from "../../test/fake-api";
import ImportClient from "../import-client";

it("uploads the recipe file", async () => {
    const result = { filename: "recipes.json", total_items: 1, processed: ["Soup"] };
    mockApi("POST /import", { status: 201, data: result });
    const data = new FormData();
    data.append("file", new File(["[]"], "recipes.json"));

    expect(await new ImportClient().saveRecipes(data)).toEqual(result);
    expect(requestsTo("POST /import")[0].body).toBe(data);
});

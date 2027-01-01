import { QueryClient } from "@tanstack/react-query";
import { addToCachedList, removeFromCachedList } from "../cached-list";
import { toggleIngredient } from "../toggle-ingredient";

interface Item { id: string }

describe("cached lists", () => {
    it("adds and removes items", () => {
        const queryClient = new QueryClient();
        queryClient.setQueryData(["items"], [{ id: "1" }]);

        addToCachedList<Item>(queryClient, "items", { id: "2" });
        expect(queryClient.getQueryData(["items"])).toEqual([{ id: "1" }, { id: "2" }]);

        removeFromCachedList<Item>(queryClient, "items", "id", "1");
        expect(queryClient.getQueryData(["items"])).toEqual([{ id: "2" }]);
    });

    it("does nothing when the list hasn't been loaded", () => {
        const queryClient = new QueryClient();

        addToCachedList<Item>(queryClient, "items", { id: "1" });
        removeFromCachedList<Item>(queryClient, "items", "id", "1");

        expect(queryClient.getQueryData(["items"])).toBeUndefined();
    });
});

describe("toggleIngredient", () => {
    const salt = { ingredient_id: "1", name: "Salt" };
    const sugar = { ingredient_id: "2", name: "Sugar" };

    it("adds a missing ingredient", () => {
        expect(toggleIngredient([salt], sugar)).toEqual([salt, sugar]);
    });

    it("removes one that's already there", () => {
        expect(toggleIngredient([salt, sugar], { ...salt })).toEqual([sugar]);
    });
});

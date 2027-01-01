import { testRemovingRows } from "../../../test/test-removing-rows";

testRemovingRows({
    page: "/search-results",
    list: "GET /search",
    row: { search_id: "s1", ingredient: "Basil", count: 3 },
    name: "Basil",
    button: "Delete Basil",
    remove: "DELETE /search/s1",
    success: "Keyword Removed",
    failure: "Unable to remove keyword"
});

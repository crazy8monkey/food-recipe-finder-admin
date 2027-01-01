import { mockApi, requestsTo } from "../../test/fake-api";
import ContactClient from "../contact-client";

const client = new ContactClient();
const reply = { from: "api" };

it.each<[string, () => Promise<unknown>, string, unknown]>([
    ["getSubmissions", () => client.getSubmissions(), "GET /contacts", undefined]
])("%s", async (_name, call, route, body) => {
    mockApi(route, { data: reply });

    expect(await call()).toEqual(reply);
    expect(requestsTo(route)).toEqual([expect.objectContaining({ body })]);
});

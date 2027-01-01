import { screen } from "@testing-library/react";
import { mockApi } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

it("lists accounts", async () => {
    mockApi("GET /account/list", { data: [{ user_id: "u1", first_name: "Ann", last_name: "Lee", email: "ann@example.com" }] });
    renderApp("/accounts");

    expect(await screen.findByText("ann@example.com")).toBeInTheDocument();
});

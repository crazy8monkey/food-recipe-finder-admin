import { screen } from "@testing-library/react";
import { mockApi } from "../../../test/fake-api";
import { renderApp } from "../../../test/render-app";

it("lists contacts", async () => {
    mockApi("GET /contacts", { data: [{ contact_id: "k1", first_name: "Bo", last_name: "Ray", date_submission: "2026-01-02" }] });
    renderApp("/contacts");

    expect(await screen.findByText("Bo Ray")).toBeInTheDocument();
    expect(screen.getByText("2026-01-02")).toBeInTheDocument();
});

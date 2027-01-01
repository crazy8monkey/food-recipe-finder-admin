import { act, screen } from "@testing-library/react";

it("mounts the app into the page", async () => {
    document.body.innerHTML = '<div id="root"></div>';

    await act(async () => {
        await import("../index");
    });

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
});

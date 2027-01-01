import { screen, waitFor } from "@testing-library/react";
import { mockApi } from "./fake-api";
import { renderApp } from "./render-app";

interface RemovableList {
    page: string;
    list: string;
    row: object;
    name: string;
    button: string;
    remove: string;
    success: string;
    failure: string;
}

/** The tests every list page with a delete button has in common. */
export const testRemovingRows = ({ page, list, row, name, button, remove, success, failure }: RemovableList) => {
    describe("removing a row", () => {
        it("takes it off the list", async () => {
            mockApi(list, { data: [row] });
            mockApi(remove, { status: 204 });
            const { user } = renderApp(page);

            await user.click(await screen.findByRole("button", { name: button }));

            expect(await screen.findByText(success)).toBeInTheDocument();
            await waitFor(() => expect(screen.queryByText(name)).not.toBeInTheDocument());
        });

        it("keeps it and says so when that fails", async () => {
            mockApi(list, { data: [row] });
            mockApi(remove, { status: 500 });
            const { user } = renderApp(page);

            await user.click(await screen.findByRole("button", { name: button }));

            expect(await screen.findByText(failure)).toBeInTheDocument();
            expect(screen.getByText(name)).toBeInTheDocument();
        });
    });
};

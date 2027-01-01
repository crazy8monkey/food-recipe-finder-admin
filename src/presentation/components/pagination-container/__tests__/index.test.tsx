import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UseQueryResult } from "@tanstack/react-query";
import PaginationContainer from "..";

interface Row { id: string; name: string | null; visible: boolean }

const columns = [
    { key: "name", label: "Name", filterable: true },
    { key: "visible", label: "Visible", filterable: true, type: "boolean", render: (row: Row) => row.visible ? "yes" : "no" }
];

const makeRows = (count: number): Row[] =>
    Array.from({ length: count }, (_, index) => ({ id: `${index + 1}`, name: `Row ${index + 1}`, visible: index % 2 === 0 }));

const table = (query: Partial<UseQueryResult<Row[]>>) => (
    <PaginationContainer rowKey="id" columns={columns} queryResult={query as UseQueryResult<Row[]>} />
);

const names = () => screen.queryAllByText(/^Row \d+$/).map((cell) => cell.textContent);

const filterBy = async (user: ReturnType<typeof userEvent.setup>, label: string) => {
    await user.click(screen.getByRole("combobox", { name: "Filter by" }));
    await user.click(within(screen.getByRole("listbox")).getByText(label));
};

describe("states", () => {
    it("shows only a spinner while loading", () => {
        render(table({ isLoading: true }));
        expect(screen.getByRole("progressbar")).toBeInTheDocument();
        expect(screen.queryByText("No data available.")).not.toBeInTheDocument();
    });

    it("shows only the error when loading fails", () => {
        render(table({ isError: true }));
        expect(screen.getByText("Failed to load data.")).toBeInTheDocument();
        expect(screen.queryByText("No data available.")).not.toBeInTheDocument();
    });

    it("says when there's no data", () => {
        render(table({ data: [] }));
        expect(screen.getByText("No data available.")).toBeInTheDocument();
    });

    it("leaves missing values blank", () => {
        render(table({ data: [{ id: "1", name: null, visible: true }] }));
        expect(screen.getAllByRole("cell")[0]).toHaveTextContent(/^$/);
    });
});

describe("paging", () => {
    it("moves between pages", async () => {
        const user = userEvent.setup();
        render(table({ data: makeRows(12) }));
        expect(names()).toEqual(["Row 1", "Row 2", "Row 3", "Row 4", "Row 5"]);

        await user.click(screen.getByRole("button", { name: /last page/i }));
        expect(names()).toEqual(["Row 11", "Row 12"]);

        await user.click(screen.getByRole("button", { name: /previous page/i }));
        expect(names()[0]).toBe("Row 6");
    });

    it("can show every row", async () => {
        const user = userEvent.setup();
        render(table({ data: makeRows(12) }));

        await user.click(screen.getByRole("combobox", { name: /rows per page/i }));
        await user.click(screen.getByRole("option", { name: "All" }));

        expect(names()).toHaveLength(12);
    });

    it("moves back when the last page empties", async () => {
        const user = userEvent.setup();
        const { rerender } = render(table({ data: makeRows(6) }));
        await user.click(screen.getByRole("button", { name: /next page/i }));
        expect(names()).toEqual(["Row 6"]);

        rerender(table({ data: makeRows(5) }));

        expect(names()).toHaveLength(5);
    });
});

describe("filtering", () => {
    it("filters by text from the first page, and can be cleared", async () => {
        const user = userEvent.setup();
        render(table({ data: [...makeRows(12), { id: "13", name: null, visible: true }] }));
        await user.click(screen.getByRole("button", { name: /next page/i }));

        await filterBy(user, "Name");
        await user.type(screen.getByLabelText("Value"), "ROW 1");
        expect(names()).toEqual(["Row 1", "Row 10", "Row 11", "Row 12"]);

        await user.click(screen.getByRole("button", { name: "Clear filter" }));
        expect(names()).toHaveLength(5);
    });

    it("filters true and false columns with radio buttons", async () => {
        const user = userEvent.setup();
        render(table({ data: makeRows(4) }));

        await filterBy(user, "Visible");
        await user.click(screen.getByLabelText("False"));

        expect(names()).toEqual(["Row 2", "Row 4"]);
    });
});

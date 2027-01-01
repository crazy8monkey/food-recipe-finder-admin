import { render, screen } from "@testing-library/react";
import CustomTabPanel from "..";

it("shows its content only when its tab is selected", () => {
    const { rerender } = render(<CustomTabPanel value={0} index={0}>Content</CustomTabPanel>);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Content");

    rerender(<CustomTabPanel value={1} index={0}>Content</CustomTabPanel>);
    expect(screen.queryByText("Content")).not.toBeInTheDocument();
    expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument();
});

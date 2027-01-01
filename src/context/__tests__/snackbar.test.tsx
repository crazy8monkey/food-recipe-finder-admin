import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useContext } from "react";
import { SnackBarContext } from "../snackbar";

const SayHi = () => {
    const { setMessage } = useContext(SnackBarContext);
    return <button onClick={() => setMessage("Hi")}>Say hi</button>;
};

it("gives components the provider's setMessage", async () => {
    const setMessage = jest.fn();
    render(<SnackBarContext.Provider value={{ setMessage }}><SayHi /></SnackBarContext.Provider>);

    await userEvent.click(screen.getByRole("button"));

    expect(setMessage).toHaveBeenCalledWith("Hi");
});

it("does nothing without a provider", async () => {
    render(<SayHi />);

    await userEvent.click(screen.getByRole("button"));

    expect(screen.getByRole("button")).toBeInTheDocument();
});

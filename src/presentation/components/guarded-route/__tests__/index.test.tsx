import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import GuardedRoute from "..";

const renderGuarded = () => render(
    <MemoryRouter initialEntries={["/private"]}>
        <Routes>
            <Route path="/" element="Login page" />
            <Route element={<GuardedRoute />}>
                <Route path="/private" element="Private page" />
            </Route>
        </Routes>
    </MemoryRouter>
);

it("shows the page when logged in", () => {
    localStorage.setItem("admin_token", "token");
    renderGuarded();
    expect(screen.getByText("Private page")).toBeInTheDocument();
});

it("goes to the login page when logged out", () => {
    renderGuarded();
    expect(screen.getByText("Login page")).toBeInTheDocument();
});

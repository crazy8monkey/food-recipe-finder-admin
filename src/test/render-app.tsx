import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import App from "../App";

let currentPath = "";

const LocationTracker = () => {
    currentPath = useLocation().pathname;
    return null;
};

/** Renders the whole app at a path, logged in unless told otherwise. */
export const renderApp = (path: string, { loggedIn = true } = {}) => {
    if (loggedIn) localStorage.setItem("admin_token", "token");

    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
        <QueryClientProvider client={queryClient}>
            <MemoryRouter initialEntries={[path]}>
                <App />
                <LocationTracker />
            </MemoryRouter>
        </QueryClientProvider>
    );

    return { user: userEvent.setup(), path: () => currentPath };
};

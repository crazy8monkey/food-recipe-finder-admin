import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react";
import { ReactNode } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";

/** Renders a use-case hook, with a cache that can be filled up front. */
export const renderUseCase = <T,>(useCase: () => T, cached: Record<string, unknown> = {}) => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    Object.entries(cached).forEach(([key, data]) => queryClient.setQueryData<unknown>(key.split("/"), data));

    let currentPath = "";
    const LocationTracker = () => {
        currentPath = useLocation().pathname;
        return null;
    };
    const wrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            <MemoryRouter>
                <LocationTracker />
                {children}
            </MemoryRouter>
        </QueryClientProvider>
    );

    return {
        ...renderHook(useCase, { wrapper }),
        cache: (key: string) => queryClient.getQueryData(key.split("/")),
        isStale: (key: string) => queryClient.getQueryState(key.split("/"))?.isInvalidated,
        path: () => currentPath
    };
};

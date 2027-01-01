import { QueryClient } from '@tanstack/react-query';

// Both leave the cache alone when the list hasn't been loaded yet.

export const addToCachedList = <T>(queryClient: QueryClient, key: string, item: T): void => {
    queryClient.setQueryData<T[]>([key], (list) => list && [...list, item]);
};

export const removeFromCachedList = <T>(queryClient: QueryClient, key: string, idKey: keyof T, id: string): void => {
    queryClient.setQueryData<T[]>([key], (list) => list?.filter((item) => item[idKey] !== id));
};

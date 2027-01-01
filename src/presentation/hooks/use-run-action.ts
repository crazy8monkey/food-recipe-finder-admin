import { useCallback, useContext } from "react";
import axios from "axios";
import { SnackBarContext } from "../../context/snackbar";

interface ActionMessages<T> {
    success?: string | ((result: T) => string);
    failure: string;
}

// Validation errors come back as a list in `detail`, only plain messages can be shown.
const getErrorMessage = (error: unknown, fallback: string): string => {
    const detail = axios.isAxiosError(error) ? error.response?.data?.detail : undefined;
    return typeof detail === "string" ? detail : fallback;
};

/** Runs an action and shows its outcome in the snackbar. Resolves to undefined when it fails. */
export const useRunAction = () => {
    const { setMessage } = useContext(SnackBarContext);

    return useCallback(async <T>(
        action: () => Promise<T>,
        { success, failure }: ActionMessages<T>
    ): Promise<T | undefined> => {
        try {
            const result = await action();
            if (success !== undefined) {
                setMessage(success instanceof Function ? success(result) : success);
            }
            return result;
        } catch (error) {
            setMessage(getErrorMessage(error, failure));
            return undefined;
        }
    }, [setMessage]);
};

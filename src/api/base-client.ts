import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig } from "axios";
import { TokenResponse } from "../domain/model/login";
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from "./auth-tokens";

type RetryableRequest = InternalAxiosRequestConfig & { _retried?: boolean };

// Shared by every client, so simultaneous 401s trigger a single refresh.
let pendingRefresh: Promise<string> | null = null;

const endSession = (): void => {
    clearTokens();
    window.location.assign("/");
};

const requestNewToken = async (): Promise<string> => {
    const refreshToken = getRefreshToken();

    if (!refreshToken) {
        endSession();
        throw new Error("No refresh token available");
    }

    try {
        // Plain axios, so this call doesn't go through the interceptors below.
        const { data } = await axios.post<TokenResponse>(
            `${process.env.REACT_APP_API_URL}/login/refresh`,
            { refresh_token: refreshToken }
        );

        // The user may have logged out while the refresh was in flight.
        if (getRefreshToken() !== refreshToken) {
            throw new Error("Session changed during token refresh");
        }

        saveTokens(data);
        return data.token;
    } catch (error) {
        // Only a rejected refresh token ends the session, not a network or server error.
        if (axios.isAxiosError(error) && error.response?.status === 401 && getRefreshToken() === refreshToken) {
            endSession();
        }
        throw error;
    }
};

const refreshAccessToken = (): Promise<string> => {
    if (!pendingRefresh) {
        pendingRefresh = requestNewToken().finally(() => {
            pendingRefresh = null;
        });
    }
    return pendingRefresh;
};

export default class BaseAPIClient {
    private client: AxiosInstance;

    constructor(url: string, headerType?: string) {
        const loginUrl = "/login";

        this.client = axios.create({
            baseURL: `${process.env.REACT_APP_API_URL}${url}`,
            headers: {
                "Content-Type": headerType ?? "application/json",
                'Access-Control-Allow-Origin':'*'
            }
        });

        // A 401 from login means wrong credentials, not an expired token.
        if (url === loginUrl) {
            return;
        }

        // Read the token per request: clients outlive the token they were created with.
        this.client.interceptors.request.use((config) => {
            const token = getAccessToken();
            if (token) {
                config.headers.set("Authorization", `Bearer ${token}`);
            }
            return config;
        });

        this.client.interceptors.response.use(undefined, async (error: AxiosError) => {
            const request = error.config as RetryableRequest | undefined;

            if (error.response?.status !== 401 || !request || request._retried) {
                return Promise.reject(error);
            }

            request._retried = true;

            // If another request already refreshed the token, just retry with the new one.
            const currentToken = getAccessToken();
            const alreadyRefreshed = currentToken !== null
                && request.headers.get("Authorization") !== `Bearer ${currentToken}`;

            if (!alreadyRefreshed) {
                try {
                    await refreshAccessToken();
                } catch {
                    return Promise.reject(error);
                }
            }

            return this.client.request(request);
        });
    }

    async get<T>(url: string): Promise<T> {
        return (await this.client.get<T>(url)).data;
    }

    async post<T>(url: string, data: unknown, config?: AxiosRequestConfig): Promise<T> {
        return (await this.client.post<T>(url, data, config)).data;
    }

    async put<T>(url: string, data: unknown): Promise<T> {
        return (await this.client.put<T>(url, data)).data;
    }

    async delete(url: string): Promise<void> {
        await this.client.delete(url);
    }
}

import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import BaseAPIClient from "../base-client";

const API_URL = "https://api.test";
const REFRESH_URL = `${API_URL}/login/refresh`;

type Reply = { status: number; data?: unknown };
type Handler = (config: InternalAxiosRequestConfig) => Reply | Promise<Reply>;

const originalAdapter = axios.defaults.adapter;
const originalApiUrl = process.env.REACT_APP_API_URL;
const originalLocation = window.location;

let requests: { url: string; method?: string; authorization: unknown; data: unknown; params: unknown }[];
let handleRefresh: Handler;
let handleRequest: Handler;
let redirect: jest.Mock;

const urlOf = (config: InternalAxiosRequestConfig) => `${config.baseURL ?? ""}${config.url ?? ""}`;
const refreshCalls = () => requests.filter(({ url }) => url === REFRESH_URL);
const apiCalls = () => requests.filter(({ url }) => url !== REFRESH_URL);

const setSession = (token: string, refreshToken?: string) => {
    localStorage.setItem("admin_token", token);
    if (refreshToken) {
        localStorage.setItem("admin_refresh_token", refreshToken);
    }
};

// Stands in for the network; the real axios and interceptors run on top of it.
const fakeAdapter = async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
    const url = urlOf(config);
    requests.push({
        url,
        method: config.method,
        authorization: config.headers.get("Authorization"),
        data: config.data,
        params: config.params
    });

    const { status, data } = await (url === REFRESH_URL ? handleRefresh : handleRequest)(config);
    const response: AxiosResponse = { status, data, statusText: "", headers: {}, config };

    if (status >= 400) {
        throw new AxiosError(`Status ${status}`, undefined, config, null, response);
    }
    return response;
};

beforeEach(() => {
    process.env.REACT_APP_API_URL = API_URL;
    localStorage.clear();
    requests = [];

    redirect = jest.fn();
    Object.defineProperty(window, "location", { configurable: true, value: { assign: redirect } });

    // By default only "new-token" is valid, and refreshing returns it.
    handleRequest = (config) =>
        config.headers.get("Authorization") === "Bearer new-token"
            ? { status: 200, data: { ok: true } }
            : { status: 401 };
    handleRefresh = () => ({ status: 200, data: { token: "new-token", refresh_token: "new-refresh" } });

    axios.defaults.adapter = fakeAdapter;
});

afterAll(() => {
    axios.defaults.adapter = originalAdapter;
    process.env.REACT_APP_API_URL = originalApiUrl;
    Object.defineProperty(window, "location", { configurable: true, value: originalLocation });
});

describe("requests", () => {
    beforeEach(() => {
        handleRequest = () => ({ status: 200, data: { ok: true } });
    });

    it("sends each method to the client's url", async () => {
        const client = new BaseAPIClient("/recipes");

        const body = await client.get("/1");
        await client.post("", { name: "a" }, { params: { type: "admin" } });
        await client.put("/1", { name: "b" });
        await client.delete("/1");

        expect(body).toEqual({ ok: true });
        expect(requests).toEqual([
            expect.objectContaining({ method: "get", url: `${API_URL}/recipes/1` }),
            expect.objectContaining({
                method: "post",
                url: `${API_URL}/recipes`,
                data: '{"name":"a"}',
                params: { type: "admin" }
            }),
            expect.objectContaining({ method: "put", url: `${API_URL}/recipes/1`, data: '{"name":"b"}' }),
            expect.objectContaining({ method: "delete", url: `${API_URL}/recipes/1` })
        ]);
    });

    it("uses the token in storage at request time", async () => {
        setSession("first");
        const client = new BaseAPIClient("/recipes");
        await client.get("");

        setSession("second");
        await client.get("");

        expect(requests.map(({ authorization }) => authorization)).toEqual(["Bearer first", "Bearer second"]);
    });

    it("sends no Authorization header without a token", async () => {
        await new BaseAPIClient("/recipes").get("");

        expect(requests[0].authorization).toBeUndefined();
    });
});

describe("expired token", () => {
    it("refreshes the token and retries the request", async () => {
        setSession("old-token", "old-refresh");

        const body = await new BaseAPIClient("/recipes").post("", { name: "a" });

        expect(body).toEqual({ ok: true });
        expect(refreshCalls()).toHaveLength(1);
        expect(refreshCalls()[0].data).toBe('{"refresh_token":"old-refresh"}');
        expect(apiCalls()).toEqual([
            expect.objectContaining({ authorization: "Bearer old-token", data: '{"name":"a"}' }),
            expect.objectContaining({ authorization: "Bearer new-token", data: '{"name":"a"}' })
        ]);
        expect(localStorage.getItem("admin_token")).toBe("new-token");
        expect(localStorage.getItem("admin_refresh_token")).toBe("new-refresh");
        expect(redirect).not.toHaveBeenCalled();
    });

    it("shares one refresh between simultaneous requests from different clients", async () => {
        setSession("old-token", "old-refresh");

        const bodies = await Promise.all([
            new BaseAPIClient("/recipes").get(""),
            new BaseAPIClient("/brands").get(""),
            new BaseAPIClient("/blog").get("")
        ]);

        expect(bodies).toEqual([{ ok: true }, { ok: true }, { ok: true }]);
        expect(refreshCalls()).toHaveLength(1);
    });

    it("retries without refreshing when the token changed while the request was in flight", async () => {
        setSession("old-token", "old-refresh");
        handleRequest = (config) => {
            if (config.headers.get("Authorization") === "Bearer new-token") {
                return { status: 200, data: { ok: true } };
            }
            setSession("new-token", "new-refresh");
            return { status: 401 };
        };

        const body = await new BaseAPIClient("/recipes").get("");

        expect(body).toEqual({ ok: true });
        expect(refreshCalls()).toHaveLength(0);
    });

    it("retries only once when the new token is also refused", async () => {
        setSession("old-token", "old-refresh");
        handleRequest = () => ({ status: 401 });

        await expect(new BaseAPIClient("/recipes").get("")).rejects.toMatchObject({ response: { status: 401 } });

        expect(apiCalls()).toHaveLength(2);
        expect(refreshCalls()).toHaveLength(1);
    });
});

describe("failed refresh", () => {
    it("logs out when there is no refresh token", async () => {
        setSession("old-token");

        await expect(new BaseAPIClient("/recipes").get("")).rejects.toMatchObject({ response: { status: 401 } });

        expect(refreshCalls()).toHaveLength(0);
        expect(localStorage.getItem("admin_token")).toBeNull();
        expect(redirect).toHaveBeenCalledWith("/");
    });

    it("logs out when the refresh token is rejected", async () => {
        setSession("old-token", "old-refresh");
        handleRefresh = () => ({ status: 401 });

        await expect(new BaseAPIClient("/recipes").get("")).rejects.toMatchObject({ response: { status: 401 } });

        expect(localStorage.getItem("admin_token")).toBeNull();
        expect(localStorage.getItem("admin_refresh_token")).toBeNull();
        expect(redirect).toHaveBeenCalledWith("/");
    });

    it.each<[string, Handler]>([
        ["server error", () => ({ status: 500 })],
        ["network error", () => { throw new AxiosError("Network Error"); }]
    ])("keeps the session on a %s, and can refresh again later", async (_name, failingRefresh) => {
        setSession("old-token", "old-refresh");
        const client = new BaseAPIClient("/recipes");
        const workingRefresh = handleRefresh;
        handleRefresh = failingRefresh;

        await expect(client.get("")).rejects.toMatchObject({ response: { status: 401 } });

        expect(localStorage.getItem("admin_token")).toBe("old-token");
        expect(redirect).not.toHaveBeenCalled();

        handleRefresh = workingRefresh;
        await expect(client.get("")).resolves.toEqual({ ok: true });
    });

    it("stays logged out when the user logs out during a refresh", async () => {
        setSession("old-token", "old-refresh");
        handleRefresh = () => {
            localStorage.clear();
            return { status: 200, data: { token: "new-token", refresh_token: "new-refresh" } };
        };

        await expect(new BaseAPIClient("/recipes").get("")).rejects.toMatchObject({ response: { status: 401 } });

        expect(localStorage.getItem("admin_token")).toBeNull();
        expect(localStorage.getItem("admin_refresh_token")).toBeNull();
    });
});

describe("errors that don't mean an expired token", () => {
    it.each([403, 404, 500])("passes a %i through without refreshing", async (status) => {
        setSession("old-token", "old-refresh");
        handleRequest = () => ({ status });

        await expect(new BaseAPIClient("/recipes").get("")).rejects.toMatchObject({ response: { status } });

        expect(requests).toHaveLength(1);
        expect(localStorage.getItem("admin_token")).toBe("old-token");
    });

    it("passes a wrong password on login through without refreshing or redirecting", async () => {
        setSession("old-token", "old-refresh");

        await expect(new BaseAPIClient("/login").post("", {})).rejects.toMatchObject({
            response: { status: 401 }
        });

        expect(requests).toHaveLength(1);
        expect(requests[0].authorization).toBeUndefined();
        expect(redirect).not.toHaveBeenCalled();
    });
});

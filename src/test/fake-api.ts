import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";

const API_URL = "https://api.test";

interface RecordedRequest {
    method: string;
    path: string;
    body: unknown;
    params: unknown;
}

interface Reply {
    status?: number;
    data?: unknown;
}

const replies = new Map<string, Reply>();
const requests: RecordedRequest[] = [];

export const resetApi = (): void => {
    replies.clear();
    requests.length = 0;
};

/** Sets the reply for a route, e.g. mockApi("GET /recipes", { data: [] }). */
export const mockApi = (route: string, reply: Reply = {}): void => {
    replies.set(route, reply);
};

export const requestsTo = (route: string): RecordedRequest[] =>
    requests.filter(({ method, path }) => `${method} ${path}` === route);

const parseBody = (data: unknown): unknown => (typeof data === "string" ? JSON.parse(data) : data);

// Stands in for the network, so the real clients and interceptors run but nothing leaves the test.
const fakeAdapter = async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
    const method = (config.method ?? "get").toUpperCase();
    const path = `${config.baseURL ?? ""}${config.url ?? ""}`.replace(API_URL, "");
    requests.push({ method, path, body: parseBody(config.data), params: config.params });

    const reply = replies.get(`${method} ${path}`);
    if (!reply) {
        throw new AxiosError(`No reply mocked for ${method} ${path}`, AxiosError.ERR_NETWORK, config);
    }

    const { status = 200, data } = reply;
    const response: AxiosResponse = { status, data, statusText: "", headers: {}, config };
    if (status >= 400) {
        throw new AxiosError(`Status ${status}`, undefined, config, null, response);
    }
    return response;
};

export const installFakeApi = (): void => {
    process.env.REACT_APP_API_URL = API_URL;
    axios.defaults.adapter = fakeAdapter;
};

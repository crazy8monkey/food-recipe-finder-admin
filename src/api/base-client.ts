import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

export default class BaseAPIClient<U> {
    private client: AxiosInstance;

    constructor(url: string, headerType?: string) {
        this.client = axios.create({
            baseURL: `${process.env.REACT_APP_API_URL}${url}`,
            headers: {
                "Content-Type": headerType ?? "application/json",
                'Access-Control-Allow-Origin':'*',
                "Authorization": `Bearer ${localStorage.getItem("admin_token")}`
            }
        });
    }

    async get<T>(url: string): Promise<AxiosResponse<T>> {
        return this.client.get(url);
    }

    async post<T>(url: string, data: U, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
        return this.client.post(url, data, config);
    }

    async put<T>(url: string, data: U): Promise<AxiosResponse<T>> {
        return this.client.put(url, data);
    }

    async delete(url: string): Promise<void> {
        return this.client.delete(url);
    }
}
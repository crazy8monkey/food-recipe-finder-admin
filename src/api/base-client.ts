import axios, { AxiosInstance, AxiosResponse } from "axios";

export default class BaseAPIClient<U> {
    private client: AxiosInstance;

    constructor(baseURL: string) {
        this.client = axios.create({
            baseURL
        });
    }

    async get<T>(url: string): Promise<AxiosResponse<T>> {
        return this.client.get(url);
    }

    async post<T>(url: string, data: U): Promise<AxiosResponse<T>> {
        return this.client.post(url, data);
    }

    async delete(url: string): Promise<void> {
        return this.client.delete(url);
    }
}
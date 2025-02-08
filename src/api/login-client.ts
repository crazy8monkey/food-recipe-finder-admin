import BaseAPIClient from "./base-client";
import { Login, TokenResponse } from "../domain/model/login";
import { AxiosRequestConfig } from "axios";

export default class LoginClient extends BaseAPIClient<any> {
    constructor() {
        super('/login')
    }
    
    async login(data: Login, type: string): Promise<TokenResponse> {
        const config: AxiosRequestConfig = {
            params: {
                type
            }
        }
        return await this.post<TokenResponse>('', data, config).then((response) => response.data);
    }
}
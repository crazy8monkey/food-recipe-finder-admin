import { ILoginRepository } from "../domain/repository/login-repository";
import BaseAPIClient from "./base-client";
import { Login, TokenResponse } from "../domain/model/login";
import { AxiosRequestConfig } from "axios";

export default class LoginClient extends BaseAPIClient implements ILoginRepository {
    constructor() {
        super('/login')
    }

    async login(data: Login, type: string): Promise<TokenResponse> {
        const config: AxiosRequestConfig = {
            params: {
                type
            }
        }
        return this.post<TokenResponse>('', data, config);
    }
}

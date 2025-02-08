import LoginClient from "../../api/login-client";
import { Login, TokenResponse } from "../model/login";
import { ILoginRepository } from "../repository/login-repository";

export default class LoginAdapter implements ILoginRepository {
    private api: LoginClient;

    constructor(api: LoginClient) {
        this.api = api;
    }
    
    async login(data: Login, type: string): Promise<TokenResponse> {
        return await this.api.login(data, type);
    }
    
}
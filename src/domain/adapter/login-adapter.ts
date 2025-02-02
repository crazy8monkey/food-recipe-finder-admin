import LoginClient from "../../api/login-client";
import { Login, TokenResponse } from "../../data/model/login";
import { ILoginRepository } from "../interface/login-repository.interface";

export default class LoginAdapter implements ILoginRepository {
    private api: LoginClient;

    constructor(api: LoginClient) {
        this.api = api;
    }
    
    async login(data: Login): Promise<TokenResponse> {
        return await this.api.login(data);
    }
    
}
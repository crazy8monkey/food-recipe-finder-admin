import LoginClient from "../../api/login-client";
import { ILoginRepository } from "../../domain/interface/login-repository.interface";
import { Login, TokenResponse } from "../model/login";

export default class LoginRepository implements ILoginRepository {
    private api: LoginClient;
    
    constructor(api: LoginClient) {
        this.api = api;
    }
    
    async login(data: Login): Promise<TokenResponse> {
        return await this.api.login(data);
    }
    
}
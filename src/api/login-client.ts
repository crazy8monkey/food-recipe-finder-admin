import BaseAPIClient from "./base-client";
import { Login, TokenResponse } from "../domain/model/login";

export default class LoginClient extends BaseAPIClient<any> {
    constructor() {
        super('/login')
    }
    
    async login(data: Login): Promise<TokenResponse> {
        return await this.post<TokenResponse>('', data).then((response) => response.data);
    }
}
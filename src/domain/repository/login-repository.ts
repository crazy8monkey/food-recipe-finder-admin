import { Login, TokenResponse } from "../model/login";

export interface ILoginRepository {
    login(data: Login): Promise<TokenResponse>
}
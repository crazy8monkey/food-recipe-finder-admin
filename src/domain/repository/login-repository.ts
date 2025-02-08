import { Login, TokenResponse } from "../model/login";

export interface ILoginRepository {
    login(data: Login, type: string): Promise<TokenResponse>
}
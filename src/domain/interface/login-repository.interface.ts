import { Login, TokenResponse } from "../../data/model/login";

export interface ILoginRepository {
    login(data: Login): Promise<TokenResponse>
}
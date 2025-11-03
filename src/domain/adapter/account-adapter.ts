import AccountClient from "../../api/account-client";
import { IAccountRepository } from "../repository/account-repository";

export default class AccountAdapter implements IAccountRepository {
    private api: AccountClient;

    constructor(api: AccountClient) {
        this.api = api;
    }
    async getList(): Promise<any[]> {
        return await this.api.getList()
    }
    
}
import AccountClient from "../../api/account-client";
import CategoryClient from "../../api/category-client";
import { Category } from "../model/category";
import { IAccountRepository } from "../repository/account-repository";
import { ICategoryRepository } from "../repository/category-repository";

export default class AccountAdapter implements IAccountRepository {
    private api: AccountClient;

    constructor(api: AccountClient) {
        this.api = api;
    }
    async getList(): Promise<any[]> {
        return await this.api.getList()
    }
    
}
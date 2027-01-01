import { IAccountRepository } from "../domain/repository/account-repository";
import { Account } from "../domain/model/account";
import BaseAPIClient from "./base-client";

export default class AccountClient extends BaseAPIClient implements IAccountRepository {
    constructor() {
        super('/account')
    }

    async getList(): Promise<Account[]> {
        return this.get<Account[]>('/list');
    }
}

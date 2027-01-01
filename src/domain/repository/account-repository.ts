import { Account } from "../model/account";

export interface IAccountRepository {
    getList(): Promise<Account[]>;
}
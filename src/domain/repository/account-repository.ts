export interface IAccountRepository {
    getList(): Promise<any[]>;
}
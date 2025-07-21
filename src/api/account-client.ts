import BaseAPIClient from "./base-client";

export default class AccountClient extends BaseAPIClient<any> {
    constructor() {
        super('/account')
    }
    
    async getList(): Promise<any[]> {
        return await this.get<any[]>('/list').then((response) => response.data);
    }

    async removeAccount(id: string): Promise<any> {
        
    }
}
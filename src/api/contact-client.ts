import BaseAPIClient from "./base-client";

export default class ContactClient extends BaseAPIClient<any> {
    constructor() {
        super('/contacts')
    }

    async getSubmissions(): Promise<any[]> {
        return await this.get<any[]>(``).then((response) => response.data);
    }
    
}
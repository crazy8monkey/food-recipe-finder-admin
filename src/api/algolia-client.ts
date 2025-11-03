import BaseAPIClient from "./base-client";

export default class AlgoliaClient extends BaseAPIClient<any> {
    constructor() {
        super('/algolia')
    }
    
    async ingredients(): Promise<any> {
        return await this.get<any>('/ingredients').then((response) => response.data);
    }
}
import BaseAPIClient from "./base-client";

export default class ImportClient extends BaseAPIClient<any> {
    constructor() {
        super('/import', 'multipart/form-data')
    }

    async saveRecipes(data: FormData): Promise<any> {
        return await this.post<any>(``, data).then((response) => response.data);
    }
    
}
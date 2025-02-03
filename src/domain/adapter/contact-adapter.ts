import ContactClient from "../../api/contact-client";
import { Contact } from "../model/contact";
import { IContactRepository } from "../repository/contact-repository";

export default class ContactAdapter implements IContactRepository {
    private api: ContactClient;
        
    constructor(api: ContactClient) {
        this.api = api;
    }
    
    async getSubmissions(): Promise<Contact[]> {
        return await this.api.getSubmissions();
    }
    
}
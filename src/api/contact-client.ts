import { IContactRepository } from "../domain/repository/contact-repository";
import { Contact } from "../domain/model/contact";
import BaseAPIClient from "./base-client";

export default class ContactClient extends BaseAPIClient implements IContactRepository {
    constructor() {
        super('/contacts')
    }

    async getSubmissions(): Promise<Contact[]> {
        return this.get<Contact[]>('');
    }
}

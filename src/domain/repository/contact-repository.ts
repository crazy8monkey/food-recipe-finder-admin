import { Contact } from "../model/contact";

export interface IContactRepository {
    getSubmissions(): Promise<Contact[]>
}
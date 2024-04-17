import api from './api.service';
const apiUrl = "/contacts";

class ContactsService {
  List() {
    return api.get(apiUrl).then((resp) => resp.data);
  }

}

export default new ContactsService();
import api from './api.service';
const apiUrl = "/settings";


class SettingsService {
  List() {
    return api.get(apiUrl).then((resp) => resp.data)
  }
  Add(data) {
    return api.post(apiUrl, data).then((resp) => resp.data);
  }
}

export default new SettingsService();
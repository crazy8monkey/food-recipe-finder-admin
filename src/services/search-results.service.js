import api from './api.service';
const apiUrl = "/search";


class SearchResultsService {
  List(data) {
    return api.get(`${apiUrl}`, data).then((resp) => resp.data)
  }
  Remove(id) {
    return api.delete(`${apiUrl}/${id}`)
  }
  KeyWords() {
    return api.get(`${apiUrl}/keywords`).then((resp) => resp.data)
  }
}

export default new SearchResultsService();
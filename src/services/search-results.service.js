import api from './api.service';
const apiUrl = "/search-results";

class SearchResultsService {
  List(data) {
    return api.get(apiUrl, data).then((resp) => resp.data).then((resp) => resp.data)
  }
  Remove(id) {
    return api.delete(`${apiUrl}/${id}`)
  }
}

export default new SearchResultsService();
import api from './api.service';
const apiUrl = "/search";
const urlParam = "?type=admin"

class SearchResultsService {
  List(data) {
    return api.get(`${apiUrl}${urlParam}`, data).then((resp) => resp.data)
  }
  Remove(id) {
    return api.delete(`${apiUrl}/${id}${urlParam}`)
  }
}

export default new SearchResultsService();